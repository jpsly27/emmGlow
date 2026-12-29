/** Vrai dès qu'une page a été affichée : l'ouverture ne rejoue pas en navigation interne. */
let entree = false;
export const dejaEntre = () => entree;
export const marquerEntree = () => {
  entree = true;
};
