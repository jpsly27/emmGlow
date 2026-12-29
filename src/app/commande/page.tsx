import type { Metadata } from "next";
import { Commande } from "@/components/boutique/Commande";
export const metadata: Metadata = { title: "Ma commande" };
export default function Page() { return <Commande />; }
