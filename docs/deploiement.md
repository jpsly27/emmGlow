# Mettre le site en ligne gratuitement (pour le montrer à Emm'glow)

Le site n'a **ni base de données ni API** : Vercel suffit. Compte environ 5 minutes. Les commandes partent par WhatsApp
depuis le téléphone du visiteur, le site n'enregistre rien.

**C'est une proposition, pas le site officiel.** Le pied de page le dit et les moteurs de recherche sont priés de ne pas
l'indexer. Toute personne qui a l'adresse peut quand même l'ouvrir : donne-la à la marque seulement.

## 0. Pousser le code

Vercel lit le dépôt GitHub `jpsly27/emmGlow`, branche `main`.

Si le dépôt est privé, l'offre gratuite de Vercel ne le déploie que si l'auteur du dernier commit est le compte GitHub
relié à Vercel. C'est déjà réglé pour ce dépôt, comme pour Capsule. Pour vérifier :

```powershell
git -C C:\Users\jpsly\IdeaProjects\emmglow config user.email
```

## 1. Vercel

1. *Add New → Project*, importe `jpsly27/emmGlow`. S'il n'apparaît pas, autorise Vercel à accéder au dépôt.
2. Nom du projet : `emmglow-demo`. Il donne l'adresse du site.
3. **Root Directory : laisser vide.** Next.js est détecté, ne change pas les commandes.
4. Variables d'environnement : **aucune**.
5. *Deploy*, puis ouvre l'adresse affichée.

## 2. Vérifier puis montrer

- **Sur ton téléphone, en 4G** : le panneau qui s'allume, quelques couleurs de robe, puis le défilement jusqu'en bas.
- **L'allumage se joue à l'ouverture de l'accueil** : recharge la page pour le revoir. Il ne se joue pas si le téléphone est
  réglé sur « réduire les animations ».
- **Une commande** : ajoute une robe Adjiré et un soin, puis ouvre *Ma commande*.
- **Les boutons WhatsApp écrivent au vrai numéro de la marque.** Rien ne part tant qu'on n'appuie pas sur Envoyer. Pour un
  essai complet, mets ton numéro dans `WHATSAPP` (`src/contenu/marque.ts`), puis remets le leur.

Parcours conseillé : le panneau et ses couleurs, Angel, les collections, les tissus Adjiré, puis une commande.

## 3. Mettre à jour

Chaque `git push` sur `main` redéploie le site.

| Pour changer | Fichier |
| --- | --- |
| Collections, couleurs, prix, tailles | `src/contenu/collections.ts` |
| Soins et prix | `src/contenu/cosmetique.ts` |
| Numéros, horaires, réseaux | `src/contenu/marque.ts` |
| Photos | `src/images/photos/` : garde le même nom de fichier |
| Films | `public/videos/` |

`src/contenu/photos.ts` est généré par `scripts/preparer.mjs` à partir de `data/`, un dossier gardé sur ta machine et
absent de GitHub.

Avant de pousser :

```powershell
npm run build
```

Pour revenir en arrière : dans Vercel, *Deployments*, la version voulue, *Instant Rollback*.

## 4. Avant le lancement officiel

- **L'accord écrit de la marque**, et les droits sur les photos et les films, mannequins compris.
- **Les points à confirmer**, à la fin de `docs/sources.md`, surtout les prix.
- **L'offre payante de Vercel** : l'offre gratuite est réservée à un usage non commercial.
- **Le nom de domaine** : *Settings → Domains*.
- **Retirer la protection de démonstration** : la ligne `robots` dans `src/app/layout.tsx` et la mention dans
  `src/components/commun/PiedDePage.tsx`.

## En cas de problème

- **Vercel refuse le commit** : voir l'étape 0.
- **« No Next.js version detected »** : *Root Directory* n'est pas vide.
- **Page de connexion Vercel au lieu du site** : tu as donné une adresse d'aperçu, donne celle de production.
