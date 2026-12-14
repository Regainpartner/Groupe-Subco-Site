// Reçoit le formulaire « Parlons de votre immeuble » et le transfère à ton
// outil (Make, Highlevel, Zapier…) via un webhook.
//
// Cloudflare Pages exécute ce fichier automatiquement à l'adresse /api/contact.
// Réglage à faire une seule fois dans Cloudflare :
//   Workers & Pages → ton projet → Settings → Variables and Secrets
//   → ajouter LEAD_WEBHOOK_URL = l'adresse du webhook (type « Secret »).
// L'adresse du webhook reste cachée côté serveur : les visiteurs ne la voient jamais.

type Env = { LEAD_WEBHOOK_URL?: string };
type Ctx = { request: Request; env: Env };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  // Piège à robots : champ invisible pour les humains. S'il est rempli, on fait
  // semblant que tout a marché, mais on n'envoie rien.
  if (clip(data.site_web, 200)) return json(200, { ok: true });

  const lead = {
    nom: clip(data.nom, 200),
    courriel: clip(data.courriel, 200),
    telephone: clip(data.telephone, 60),
    portes: clip(data.portes, 60),
  };
  if (!lead.nom || !EMAIL.test(lead.courriel)) return json(422, { ok: false, error: "invalid" });

  const url = env.LEAD_WEBHOOK_URL;
  if (!url) return json(500, { ok: false, error: "not_configured" });

  const payload = {
    ...lead,
    source: "Site Subco — formulaire Parlons de votre immeuble",
    page: request.headers.get("referer") ?? "",
    recu_le: new Date().toISOString(),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return json(502, { ok: false, error: "webhook_failed", status: res.status });
  } catch {
    return json(502, { ok: false, error: "webhook_unreachable" });
  }

  return json(200, { ok: true });
};
