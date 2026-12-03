# rahanja.github.io

Portfolio de **Hanjasoa Rasolofomanana**, développeur Laravel senior et fullstack.

Construit avec **Vue 3 + TypeScript + Vite**, bilingue FR / EN, déployé sur GitHub Pages par GitHub Actions.

## Lancer en local

```bash
npm install
npm run dev
```

## Modifier le contenu

Tous les textes (FR et EN), les projets, la stack et le parcours sont dans `src/data/site.ts`.
Les composants de chaque section sont dans `src/components/`.

## Ajouter le CV

1. Déposer le fichier dans `public/cv.pdf`.
2. Dans `src/data/site.ts`, renseigner `cv: \`${import.meta.env.BASE_URL}cv.pdf\``.

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui construit le site et le publie sur
https://rahanja.github.io (Settings → Pages → Source : **GitHub Actions**).
