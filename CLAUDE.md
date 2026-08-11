# CLAUDE.md — Site vitrine restaurant

Ce fichier définit les règles que Claude Code doit respecter sur ce projet. Il n'est pas décoratif : toute génération de code doit s'y conformer.

## Nature du projet
- Site vitrine **single-page** (une seule page, sections ancrées : Accueil / Menu / Horaires / Contact)
- Statique — pas de backend, pas de base de données
- Objectif : présenter le restaurant, donner les infos pratiques, pousser au contact/réservation par téléphone ou lien externe

## Stack technique
- HTML5 sémantique
- CSS pur (pas de framework CSS type Tailwind/Bootstrap, sauf décision contraire explicite)
- Pas de JS framework — vanilla JS uniquement si nécessaire (menu burger mobile, smooth scroll)

## Structure des fichiers — séparation stricte HTML / CSS
```
/
├── index.html
├── css/
│   ├── reset.css        # reset navigateur
│   ├── variables.css     # tokens du protocole design (couleurs, typo, espacements)
│   ├── layout.css        # grille, structure des sections
│   └── components.css    # boutons, cartes menu, nav, etc.
├── js/
│   └── main.js            # si nécessaire uniquement
├── assets/
│   ├── images/
│   └── fonts/
├── CLAUDE.md
└── protocole-design.md
```
Règle : **aucun style inline, aucun `<style>` dans le HTML**. Tout passe par `css/`.

## Conventions de nommage
- Classes CSS en `kebab-case`, méthodologie BEM légère (`bloc__element--modificateur`)
- IDs uniquement pour les ancres de navigation (`#menu`, `#contact`, `#horaires`)

## Déploiement
- Repo GitHub → push sur `main` → déploiement automatique Vercel
- DNS géré via IONOS (A record + CNAME `cname.vercel-dns.com`), même config que les autres domaines Impartial Games
- Pas de merge direct sur `main` sans vérif visuelle locale au préalable

## Ce que Claude Code NE DOIT PAS faire
- Ne pas introduire de framework CSS ou JS sans validation explicite
- Ne pas modifier `variables.css` sans que ce soit demandé — ce fichier reflète le protocole design, il est la source de vérité
- Ne pas générer de contenu factice définitif (nom du restaurant, plats, prix) sans le signaler comme placeholder

## À compléter avant toute génération de contenu réel
- [ ] Nom du restaurant
- [ ] Type de cuisine
- [ ] Ton de la marque (chaleureux / gastronomique / décontracté / familial...)
- [ ] Contenu réel du menu et des horaires
