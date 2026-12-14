# Site Subco — mise en ligne et entretien

Ce dossier contient le site Subco exporté de Webild, nettoyé et allégé pour les cellulaires.
Il est prêt à être hébergé sur **Cloudflare Pages**.

---

## 1. Ce qui a changé par rapport à l'export Webild

**Sur cellulaire et tablette** (écran tactile ou écran de moins de 880 px), le site garde son look, mais :

- **Le fond animé en 3D** (lignes topographiques + petits avions) est coupé. Les sections gardent leur couleur de fond normale. La librairie 3D (≈ 530 ko) n'est même plus téléchargée.
- **Le carrousel des partenaires** n'utilise plus la lentille de verre en 3D. C'est une version HTML/CSS : même ovale, même légende, même compteur, avec un fondu entre les logos. La section est aussi plus courte : 0,6 écran par partenaire au lieu d'un écran complet.
- **Les textes** apparaissent en fondu, sans l'effet de flou animé (c'était très lourd pour un téléphone).
- **Le bouton fixe « Prendre rendez-vous »** n'a plus de flou derrière lui. Un fond semi-opaque donne le même look.
- **Les images** ne sont plus toutes forcées à se charger d'un coup après l'intro. Elles se chargent au fur et à mesure qu'on défile.
- **Le défilement** est celui du téléphone (natif), sans la librairie de défilement adouci.
- **L'écran de chargement SUBCO** dure 1,6 s à la première visite (au lieu de 3 s) et 0,8 s aux visites suivantes.

**Sur desktop**, rien ne change visuellement : la 3D, la lentille, les flous et le défilement adouci sont tous là.

**Partout :**

- **Le formulaire de contact envoie vraiment les demandes.** Dans la version Webild, il affichait « Merci » sans rien envoyer (voir la section 2).
- Le code propre à l'éditeur Webild a été retiré (éditeur visuel, filigrane animé, branchements de leur sandbox). C'était environ 300 ko de JavaScript inutile.
- Les librairies inutilisées ont été enlevées (cartes, physique, 3D React, carrousel).
- La page est déclarée en français (`fr-CA`) et une seule police est chargée (Archivo) au lieu de trois.
- Un script copie les images en version légère (WebP) dans le projet (voir la section 4).

---

## 2. ⚠️ Brancher le formulaire (obligatoire)

Le formulaire « Parlons de votre immeuble » envoie la demande à `/api/contact`.
C'est une petite fonction Cloudflare (`functions/api/contact.ts`) qui la transfère à **ton webhook** (Make, Highlevel, Zapier…).

1. Crée un webhook qui reçoit du JSON. Par exemple, dans Make : scénario → module « Webhooks › Custom webhook » → copier l'adresse.
2. Dans Cloudflare, va dans ton projet Pages → **Settings** → **Variables and Secrets** → **Add**.
   - Nom : `LEAD_WEBHOOK_URL`
   - Valeur : l'adresse du webhook
   - Type : **Secret**
3. Redéploie le projet (onglet **Deployments** → « Retry deployment »), puis fais un test à partir de ton cell.

Le webhook reçoit ceci :

```json
{
  "nom": "Julie Tremblay",
  "courriel": "julie@exemple.ca",
  "telephone": "450 555-0199",
  "portes": "36",
  "source": "Site Subco — formulaire Parlons de votre immeuble",
  "page": "https://ton-domaine/",
  "recu_le": "2026-12-14T15:09:30.677Z"
}
```

Si le webhook n'est pas configuré ou ne répond pas, le visiteur voit
« Oups, l'envoi n'a pas fonctionné… ». Le site ne fait plus semblant que tout a marché.
Un champ invisible piège aussi les robots de spam : leurs envois ne sont pas transférés.

---

## 3. Mettre en ligne sur Cloudflare Pages (avec GitHub, recommandé)

Avec GitHub, chaque modification (par toi ou par Claude Code, même à partir de ton téléphone) se met en ligne toute seule.

1. **GitHub** : crée un dépôt **privé** (ex. `subco-site`) et mets-y tout le contenu de ce dossier.
2. **Cloudflare** → Workers & Pages → **Create** → onglet **Pages** → **Import an existing Git repository** → choisis le dépôt.
3. Réglages du build :
   - Framework preset : `None`
   - Build command : `pnpm run build`
   - Build output directory : `dist`
4. **Save and Deploy**. Cloudflare te donne une adresse `xxxx.pages.dev` : teste-la sur ton cell.
5. Ajoute `LEAD_WEBHOOK_URL` (section 2), puis redéploie.
6. **Ton domaine** : projet Pages → **Custom domains** → **Set up a custom domain**.

> Les menus de Cloudflare changent de temps en temps. Si un nom diffère un peu, le principe reste le même.
> Au premier build, regarde le journal (build log). Il doit afficher une ligne
> `Images : 28 trouvées · … optimisées`, puis `✓ built`.

**Autre option, sans GitHub** (à partir d'un terminal, dans ce dossier) :

```bash
pnpm install
pnpm run build
npx wrangler pages deploy dist --project-name subco-site
```

(Le glisser-déposer du dossier `dist` dans le tableau de bord ne suffit pas : il ne prend pas la fonction du formulaire.)

---

## 4. Les images

Les photos téléversées dans Webild sont des PNG pleine grandeur, stockées chez Webild.
Avant chaque build, `scripts/optimize-images.mjs` :

- télécharge chaque image une seule fois ;
- la convertit en WebP (1600 px de large max, 2560 px pour le hero et le ciel) ;
- la range dans `public/media/` et note la correspondance dans `src/content/media-manifest.json`.

Si une image ne peut pas être téléchargée, le site garde son adresse Webild. Le build ne plante pas.

**Pour ne plus dépendre de Webild**, roule une fois sur ton ordi :

```bash
pnpm install
pnpm images
```

Ensuite, ajoute `public/media/` et `src/content/media-manifest.json` dans GitHub. Après ça, tu peux fermer ton compte Webild sans perdre tes photos.
(À faire **avant** de fermer Webild.)

Pour **ajouter ou changer une photo** : mets la nouvelle adresse d'image dans le code (ou une image dans `public/`), puis relance `pnpm images`.

---

## 5. Où modifier le contenu

| Quoi | Fichier |
|---|---|
| Textes et photos de la page (hero, démarche, profils, résultat, équipe, formulaire) | `src/pages/HomePage.tsx` |
| Menu du haut, bouton « Prendre rendez-vous », pied de page | `src/components/Layout.tsx` |
| Partenaires du carrousel | `src/content/partners.ts` |
| Couleurs, tailles de texte | `src/index.css` (début du fichier) |
| Titre et description Google / partage | `index.html` |
| Ce qui est allégé sur cellulaire | `src/lib/lite.ts` (règle) + chercher `isLite` dans le code |

Le plus simple : ouvre le dépôt avec Claude Code et demande la modification en mots.

---

## 6. Travailler en local (optionnel)

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

En local, le formulaire affiche « Oups… » parce que la fonction `/api/contact` n'existe que sur Cloudflare. C'est normal.
Pour tester le formulaire en local : `pnpm run build` puis `npx wrangler pages dev dist`.

---

## 7. À vérifier avant de fermer le site Webild

- [ ] Le site `.pages.dev` roule bien sur ton cell (iPhone et Android si possible).
- [ ] `LEAD_WEBHOOK_URL` est configuré et une demande de test se rend dans ton outil.
- [ ] Les images sont copiées dans le dépôt (section 4).
- [ ] Ton domaine pointe vers Cloudflare.
- [ ] Contenu : les étiquettes **[RÔLE]** de l'équipe sont encore là. Il reste aussi « Design by Webild » dans le pied de page et l'image de partage (`og:image` dans `index.html`), qui est encore hébergée chez Webild.
