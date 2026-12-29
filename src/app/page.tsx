import { Adjire, Angel, Commander, Cosmetique, Podium } from "@/components/accueil/Accueil";
import { Vitrine } from "@/components/accueil/Vitrine";

export default function Accueil() {
  return (
    <>
      <Vitrine />
      <Angel />
      <Podium />
      <Adjire />
      <Cosmetique />
      <Commander />
    </>
  );
}
