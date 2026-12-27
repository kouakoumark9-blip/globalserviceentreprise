# Global Services Entreprise — site vitrine

Next.js (App Router), Tailwind CSS, Lucide React. Node 20.9 ou plus récent.

## Lancer le site

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Mettre en ligne (Vercel)

1. Placer le projet dans un dépôt GitHub, puis l'importer sur vercel.com.
2. Ajouter la variable `NEXT_PUBLIC_SITE_URL` avec votre nom de domaine (ex. `https://www.exemple.ci`).

## Modifier le contenu

| Quoi | Où |
|---|---|
| Téléphone, e-mail, mentions légales | `lib/site.ts` |
| Les 3 expertises | `lib/expertises.ts` |
| Couleurs | `app/globals.css` |
| Photos | `public/images/` |

## À faire avant la publication

- Remplir RCCM, compte contribuable, directeur de publication et hébergeur dans `lib/site.ts`.
- Remplacer les photos d'illustration (Pexels) par vos propres photos.
- Vérifier que les engagements affichés (matériel garanti, maintenance, respect des normes) correspondent à votre offre.
- Créer la fiche Google Business Profile de l'entreprise (important pour le référencement local).
