import type { Metadata } from "next";
import { Soins } from "@/components/boutique/Soins";
export const metadata: Metadata = { title: "Cosmétique", description: "Les gammes de soins Emm’glow par teint, avec les prix." };
export default function Page() { return <Soins />; }
