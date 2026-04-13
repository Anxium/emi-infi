# Site vitrine — Infirmière à domicile (POC)

Site statique [Astro](https://astro.build) pour une infirmière indépendante conventionnée INAMI en Belgique.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # génère ./dist
npm run preview    # sert le build statique
```

## Structure

- `src/data/site.ts` — **source unique** des informations du site (nom, téléphone, INAMI, communes, services, FAQ, SEO meta). C'est le seul fichier à modifier pour personnaliser.
- `src/layouts/BaseLayout.astro` — balises `<head>` (SEO, Open Graph, Twitter, JSON-LD MedicalBusiness + FAQPage).
- `src/components/` — sections de la page (Hero, Services, About, Zone, FAQ, Contact, Footer) + `StickyCallButton` mobile + `RevealOnScroll` (animation).
- `src/pages/` — `index.astro` (one-page), `mentions-legales.astro`, `confidentialite.astro`, `404.astro`.
- `src/styles/global.css` — design tokens, reset, accessibilité, `prefers-reduced-motion`.
- `public/` — favicon, manifest, OG image, robots.txt, `_headers` (sécurité Netlify).
- `astro.config.mjs` — sitemap automatique (`@astrojs/sitemap`).

## Personnaliser (remplacer les placeholders)

Tous les placeholders suivent le format `{{NOM_PLACEHOLDER}}`. Pour personnaliser :

1. **Ouvrir `src/data/site.ts`** et remplacer toutes les valeurs `{{...}}` par les vraies informations :
   - `nom`, `ville`, `codePostal`, `rue`
   - `telephoneAffiche` / `telephoneLien` / `whatsappLien` (formats internationaux sans espaces pour les deux derniers)
   - `email`, `inami`, `bce`
   - `communes` — liste des communes desservies
   - `geo.latitude` / `geo.longitude` — coordonnées du cabinet/référence
   - Services, FAQ si besoin d'ajustements
   - `meta.title` / `meta.description`
2. **Remplacer le placeholder photo pro** dans `src/components/Hero.astro` (bloc `<!-- Emplacement photo pro -->`) par une vraie `<img>` ou le composant `<Image>` d'Astro.
3. **Ajouter `public/apple-touch-icon.png`** (180×180 px) pour iOS.
4. **Mettre à jour `astro.config.mjs`** : remplacer `https://example.be` par le vrai domaine.
5. **Mettre à jour `public/robots.txt`** et `public/manifest.webmanifest` en conséquence.
6. **Mentions légales** (`src/pages/mentions-legales.astro`) : remplacer `{{HÉBERGEUR}}`.

Pour trouver tous les placeholders restants :
```bash
grep -RIn "{{" src public
```

## Checklist avant déploiement

- [ ] Tous les placeholders `{{...}}` remplacés (voir commande ci-dessus)
- [ ] Photo pro ajoutée
- [ ] `apple-touch-icon.png` ajouté
- [ ] Domaine mis à jour dans `astro.config.mjs` + `robots.txt`
- [ ] Lighthouse ≥ 95 sur les 4 catégories
- [ ] Test clavier : tab order, focus visible partout
- [ ] Test `prefers-reduced-motion` : aucune animation
- [ ] Test du formulaire : ouvre bien le client mail
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) sur l'URL de preview
- [ ] Validateur HTML [W3C](https://validator.w3.org/) : 0 erreur

## Déploiement

Le site est 100 % statique — déployable partout :

- **Netlify** : drag-and-drop du dossier `dist/` ou connexion Git. Le fichier `public/_headers` est automatiquement pris en compte.
- **Vercel** : connexion Git directe. Pour les headers, ajouter un `vercel.json`.
- **GitHub Pages / Cloudflare Pages** : build command `npm run build`, publish directory `dist`.

## SEO & accessibilité — pensés dès l'origine

- `<html lang="fr-BE">`, un seul `<h1>` par page, hiérarchie stricte.
- Schema.org `MedicalBusiness` (avec `geo`, `areaServed` multi-communes, `hasOfferCatalog`) + `FAQPage`.
- Open Graph + Twitter Card.
- Sitemap XML + `robots.txt`.
- Contrastes WCAG AA, `:focus-visible`, skip-link, navigation clavier complète.
- Animations désactivées si `prefers-reduced-motion`.
- Aucun tracker tiers. Fonts auto-hébergées (RGPD-friendly, perf).

## Hors scope — à prévoir en phase 2

- Pages par commune (« Infirmière à domicile à Waterloo », etc.) pour le SEO local longue traîne
- Carte interactive Leaflet + OpenStreetMap de la zone
- Analytics privacy-first ([Plausible](https://plausible.io) ou [Umami](https://umami.is))
- Intégration Google Business Profile (avis)
- Formulaire de contact avec vrai backend (Formspree, Web3Forms, ou fonction serverless)
