// Si une image a été copiée en version légère dans public/media (voir
// scripts/optimize-images.mjs), on utilise la copie locale. Sinon, l'adresse d'origine.
import manifest from "@/content/media-manifest.json";

const local = manifest as Record<string, string>;

export const isVideoSrc = (src?: string | null) => !!src && /\.(?:mp4|webm|mov|m4v|ogv|ogg)(?:$|[?#&])/i.test(src.trim());

export const localMediaSrc = <T extends string | undefined | null>(src: T): T => (src && local[src] ? (local[src] as T) : src);
