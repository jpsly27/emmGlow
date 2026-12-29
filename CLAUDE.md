@AGENTS.md

# Emm'glow

Proposition de site pour Emm'glow (vêtements et cosmétique, Abidjan). Next.js seul, port 3013, pas de base de données.

- Un fait, un prix ou une couleur sans source dans `docs/sources.md` ne va pas sur le site.
- Pas de prix connu : écrire « Prix sur WhatsApp », ne rien inventer.
- Textes simples et factuels, en français. Aucune promesse de résultat sur la peau.
- Ne pas retoucher la peau ni l'éclaircir : les photos gardent leur exposition d'origine.
- Garder `noindex` et la mention du pied de page tant que la marque n'a pas validé.
- `src/contenu/photos.ts` est généré par `scripts/preparer.mjs`.
- Respecter `prefers-reduced-motion` dans toute animation.
