import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fiche } from "@/components/boutique/Fiche";
import { COLLECTIONS, collection } from "@/contenu/collections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => COLLECTIONS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = collection((await params).slug);
  return c ? { title: `${c.genre} ${c.nom}`, description: c.texte } : {};
}
export default async function Page({ params }: Props) {
  const c = collection((await params).slug);
  if (!c) notFound();
  return <Fiche c={c} />;
}
