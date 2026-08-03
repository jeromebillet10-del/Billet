# TRASH — Casquettes Trail

Site vitrine animé pour TRASH, marque de casquettes techniques de trail. Construit avec React, TypeScript, Tailwind CSS v4 et Framer Motion.

## Fonctionnalités

- **Hero animé** : montagnes en parallaxe, casquette flottante avec rotation liée au scroll et tilt 3D au mouvement de la souris, apparition du titre mot par mot.
- **Slider Collection** : les 4 casquettes (Summit Sand, Alpine Sage, Granite Grey, Dusk Lavender) navigables au clic, au swipe/drag, avec panneau produit animé.
- **Section Histoire** : mise en avant du dos de la casquette (identique sur les 4 coloris) et des points techniques.
- **Bandeau défilant** + grille de caractéristiques techniques.
- **Panier latéral** fonctionnel (ajout/suppression, total) — sans paiement réel.
- Polices auto-hébergées (Archivo Black + Space Grotesk), aucune dépendance externe au runtime.

## Développement

```bash
npm install
npm run dev      # serveur de dev
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Structure

- `src/components/` — Nav, Hero, Mountains (SVG parallaxe), Collection, Story, Marquee, Features, Newsletter, Footer, CartDrawer
- `src/context/CartContext.tsx` — état panier
- `src/data/products.ts` — les 4 coloris (nom, prix, description, image)
- `src/assets/caps/` — visuels détourés (fond transparent) en `.webp`
- `src/assets/fonts/` — polices auto-hébergées en `.woff2`
