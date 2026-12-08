# Suivi des corrections de l'audit (décembre 2026)

Rapport complet : [audit-2026-12.md](audit-2026-12.md). Les numéros renvoient aux points du rapport.
Règle : **une PR par tâche**. Cocher la case et noter le lien de la PR une fois fusionnée.

## P1 — À faire en premier

- [x] **#1a Pied de page : colonne « Services » vers les 5 pages Lyon** — `Footer.tsx` (PR « Link Lyon service pages from footer »)
- [ ] **#1b Liens vers les pages Lyon depuis l'accueil + liens croisés entre pages Lyon** — `About.tsx`, `src/app/*-lyon/page.tsx`
- [ ] **#3 Retirer « Architecte DPLG »** → « Architecte EPFL inscrite à l'Ordre » — `src/app/renovation-appartement-lyon/layout.tsx`
- [x] **#5 FAQ visibles dans le HTML + schéma FAQPage complet** (`forceMount` ou `<details>`, JSON-LD généré depuis `faqItems`) — pages `*-lyon`, `ui/accordion.tsx` (PR « Render FAQ answers in HTML and build FAQPage schema from them »)
- [ ] **#6 Accueil : H1 avec mot-clé, boutons « Parler de mon projet » / « Voir les réalisations », ligne de réassurance** — `Hero.tsx`
- [x] **#2a Page Mentions légales** (`noindex`, adresse uniquement sur cette page) + lien dans le pied de page — `src/app/mentions-legales/page.tsx`, `Footer.tsx`
  - Reste éventuellement à ajouter : assurance professionnelle (assureur, couverture), n° de TVA intracommunautaire si la société y est assujettie
- [ ] **#2b Politique de confidentialité + consentement cookies GA4** (ou passer à un outil exempté) + mention RGPD sous le formulaire — nouvelle page, `Analytics.tsx`, `Contact.tsx`, `Footer.tsx`
- [ ] **#4 Images : redimensionner les sources (≤ 1 600 px, WebP), `loading="lazy"`, supprimer `src/assets/hero-image.jpg`** — `src/assets/**`, `ProjectCarousel.tsx`, `Hero.tsx`, `projets/page.tsx`

## P2 — Ensuite

- [ ] **#7 Charger la police Inter avec `next/font`** — `layout.tsx`, `globals.css`
- [ ] **#8 Alléger le JavaScript** : retirer `'use client'` des pages, React Query et un toaster, dépendances et composants morts — `providers.tsx`, `package.json`
- [ ] **#9 Anciennes URL de projets** : `noindex` + canonical + redirection meta — `projets/[slug]/page.tsx`
- [ ] **#10 Contraste de l'orange** : créer `--accent-text` plus foncé pour le texte — `globals.css`
- [ ] **#11 Bouton Contact du menu → vrai lien `/#contact`** — `Navigation.tsx`, `a-propos/page.tsx`
- [ ] **#12 Données structurées** : code postal 69000, `@id` unique de l'atelier, vrai logo, images absolues, `ItemList` — `page.tsx`, pages `*-lyon`, `projets/[slug]`
- [ ] **#13 Titres/descriptions SEO des projets** (`seoTitle`, `seoDescription`, « Bagnères ») — `src/data/projects.ts`

## P3 — Contenu et confiance

- [ ] **#15 Relire les textes des missions de l'accueil** (copier-coller, coquilles) — `About.tsx`
- [ ] **#16 Améliorer le formulaire de contact** (type de projet, commune, `autoComplete`, confirmation dans la page) — `Contact.tsx`
- [ ] **#14 Portrait, avis clients, n° d'Ordre, réalisations sur l'accueil, avant/après** — contenu à fournir
- [ ] **#17 Différencier le contenu des pages Lyon** — contenu à fournir

## P4 — Hygiène technique (peut être regroupé en une PR)

- [ ] #18 `<main>` sur l'accueil · #19 hiérarchie des titres · #20 `aria-label`/`aria-expanded` du menu mobile · #21 logo EPFL en local · #22 retirer `keywords` · #23 sitemap `monthly` · #24 GA seulement en production · #26 renommer le paquet + README · #27 image OG par page service
