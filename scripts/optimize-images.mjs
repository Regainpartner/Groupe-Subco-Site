// Copie les images du site (hébergées chez Webild) dans le projet, en version
// légère (format WebP, taille adaptée au web), puis note la correspondance dans
// src/content/media-manifest.json. Le site utilise ensuite ces copies locales.
//
// Pourquoi :
//  - Les photos téléversées dans Webild sont des PNG pleine grandeur, souvent
//    plusieurs Mo chacune. Un téléphone met du temps à les télécharger ET à les
//    décoder (c'est une source de lag). En WebP redimensionné, c'est beaucoup plus léger.
//  - Le site ne dépend plus des serveurs de Webild pour ses images.
//
// Ça roule tout seul avant chaque build (`pnpm build`). Une image déjà copiée
// n'est pas retéléchargée. Si une image ne peut pas être téléchargée, le site
// garde simplement l'adresse d'origine : le build ne plante jamais à cause de ça.
//
// Conseil : après le premier build réussi, garde le dossier public/media et le
// fichier src/content/media-manifest.json dans ton projet (git). Comme ça, même
// si tu fermes ton compte Webild, les images restent.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "src");
const OUT_DIR = join(ROOT, "public", "media");
const MANIFEST = join(SRC, "content", "media-manifest.json");

// Images qui s'affichent en plein écran (ou qu'on agrandit) : on garde plus de détail.
const LARGE = [/uploaded-1797136054463-rnl7h5ei\.png$/, /private-jets\/sky\.jpg$/];
const MAX_W = 1600;
const MAX_W_LARGE = 2560;

// Pour tester sans Internet : MEDIA_FETCH_REWRITE="https://storage.googleapis.com=>http://localhost:4199"
const [rewriteFrom, rewriteTo] = (process.env.MEDIA_FETCH_REWRITE ?? "").split("=>");

const URL_RE = /https:\/\/storage\.googleapis\.com\/webild\/[^\s"'`)]+?\.(?:png|jpe?g|webp)(?=[\s"'`)]|$)/gi;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(name) ? [p] : [];
  });

const files = walk(SRC);
const urls = [...new Set(files.flatMap((f) => readFileSync(f, "utf8").match(URL_RE) ?? []))].sort();

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
mkdirSync(OUT_DIR, { recursive: true });

const slug = (url) => {
  const name = basename(url, extname(url)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 8);
  return `${name}-${hash}.webp`;
};

let made = 0;
let kept = 0;
let failed = 0;
let before = 0;
let after = 0;

for (const url of urls) {
  const file = slug(url);
  const out = join(OUT_DIR, file);
  const publicPath = `/media/${file}`;
  if (existsSync(out)) {
    manifest[url] = publicPath;
    kept++;
    continue;
  }
  const fetchUrl = rewriteFrom ? url.replace(rewriteFrom, rewriteTo) : url;
  try {
    const res = await fetch(fetchUrl, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const input = Buffer.from(await res.arrayBuffer());
    const maxW = LARGE.some((re) => re.test(url)) ? MAX_W_LARGE : MAX_W;
    const output = await sharp(input, { failOn: "none" })
      .rotate()
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 80, alphaQuality: 90, effort: 5 })
      .toBuffer();
    writeFileSync(out, output);
    manifest[url] = publicPath;
    made++;
    before += input.length;
    after += output.length;
  } catch (err) {
    failed++;
    delete manifest[url];
    console.warn(`  ! image gardée à son adresse d'origine (${err.message}) : ${url}`);
  }
}

// On retire du manifeste les images qui ne sont plus utilisées dans le code.
for (const url of Object.keys(manifest)) if (!urls.includes(url)) delete manifest[url];

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

const mb = (n) => (n / 1e6).toFixed(1);
console.log(
  `Images : ${urls.length} trouvées · ${made} optimisées` +
    (made ? ` (${mb(before)} Mo → ${mb(after)} Mo)` : "") +
    ` · ${kept} déjà prêtes · ${failed} laissées en ligne` +
    ` → ${relative(ROOT, MANIFEST)}`,
);
