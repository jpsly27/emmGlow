/** Coordonnées publiées sur TikTok, Instagram et le catalogue WhatsApp. */
export const TELEPHONE = { affiche: "+225 01 42 53 37 28", lien: "+2250142533728" };
/** Identifiant WhatsApp du catalogue : l’ancien numéro à 8 chiffres, encore actif (wa.me/c/22542533728). */
export const WHATSAPP = "22542533728";
export const CATALOGUE = `https://wa.me/c/${WHATSAPP}`;
export const RESEAUX = [
  { nom: "TikTok", href: "https://www.tiktok.com/@emmagnaly" },
  { nom: "Instagram", href: "https://www.instagram.com/emmglowoff/" },
  { nom: "Catalogue WhatsApp", href: CATALOGUE },
];
export const OUVERTURE: [number, number] = [9, 21];

export const lienWhatsApp = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
export const prixAffiche = (p?: number) => (p ? `${p.toLocaleString("fr-FR").replace(/\s/g, "\u00a0")}\u00a0F\u00a0CFA` : "Prix sur WhatsApp");

/** Heure d’Abidjan, égale à l’UTC toute l’année. */
export function etatBoutique(d: Date) {
  const h = d.getUTCHours();
  return h >= OUVERTURE[0] && h < OUVERTURE[1] ? `Ouvert jusqu’à ${OUVERTURE[1]}h` : `Fermé, on répond dès ${OUVERTURE[0]}h`;
}
