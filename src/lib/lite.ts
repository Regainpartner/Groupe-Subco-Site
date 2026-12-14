// Mode « léger » : cellulaires et tablettes (écran tactile ou écran étroit).
// Calculé une seule fois au chargement. En mode léger, le site garde son look
// mais coupe ce qui coûte cher au téléphone : les fonds 3D (WebGL), les flous
// animés, le flou derrière le bouton fixe et le chargement forcé des images.
// Le desktop (souris + écran de 880 px et plus) garde tous ses effets.

const query = "(pointer: coarse), (max-width: 879px)";

export const isLite: boolean =
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches;

if (typeof document !== "undefined" && isLite) {
  document.documentElement.classList.add("lite");
}
