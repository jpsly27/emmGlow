import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Coquille } from "@/components/commun/Coquille";
import { Entete } from "@/components/commun/Entete";
import { PiedDePage } from "@/components/commun/PiedDePage";
import "./globals.css";

const titre = localFont({ src: "../fonts/gilda.woff2", variable: "--police-titre", weight: "400", display: "swap" });
const texte = localFont({ src: "../fonts/albert.woff2", variable: "--police-texte", weight: "400 700", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Emm’glow, vêtements et cosmétique", template: "%s, Emm’glow" },
  description: "Robes, combinaisons, ensembles, boubous et cosmétiques Emm’glow. Commande sur WhatsApp, expédition partout.",
  // Proposition non validée par la marque : on reste hors des moteurs de recherche.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0c090c", width: "device-width", initialScale: 1 };

export default function Racine({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}>
      <body>
        <a className="aller-au-contenu" href="#contenu">Aller au contenu</a>
        <Coquille>
          <Entete />
          <main id="contenu">{children}</main>
          <PiedDePage />
        </Coquille>
      </body>
    </html>
  );
}
