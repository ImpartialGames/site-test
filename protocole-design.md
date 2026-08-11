# Protocole Design — Site vitrine restaurant

Ce fichier est la source de vérité visuelle. Chaque valeur ici doit se retrouver littéralement dans `css/variables.css`. Si une valeur n'est pas définie ici, elle ne doit pas apparaître dans le code.

⚠️ **Ce fichier est actuellement un squelette.** Aucune des valeurs ci-dessous n'est réelle — elles doivent être remplacées avant que Claude Code génère quoi que ce soit de définitif. Un protocole design rempli de valeurs par défaut ne protège de rien.

## 1. Identité
- Nom du restaurant : `[ZHONG TONG]`
- Type de cuisine : `[Cuisine chinoise et vietnamienne]`
- Positionnement (gastronomique / bistrot / familial / street food...) : `[Familial]`
- Ton du copywriting (formel / chaleureux / direct...) : `[Chaleureuse]`

## 2. Couleurs
--color-primary	
#B3202C (rouge laqué)	CTA, accents forts, nav active
--color-secondary	
#C79A3D (or mat)	détails, bordures, séparateurs
--color-accent	
#0F5C4A (vert jade profond)	contrepoint, badges, hover
--color-bg	
#FAF5EC (ivoire papier de riz)	fond principal
--color-bg-dark	
#1C1712 (laque noire)	sections contrastées, footer
--color-text	
#241C16	texte courant
--color-text-muted	
#786B5C	légendes, infos secondaires
--color-text-inverse	
#FAF5EC	texte sur fond sombre

Contrainte : contraste texte/fond conforme WCAG AA minimum (ratio ≥ 4.5:1).

## 3. Typographie
- Police titres : `Fraunces` (Google Fonts, serif chaleureux, s'accorde avec le rouge laqué/or mat sans tomber dans le cliché "asiatique")
- Police texte courant : `Work Sans` (Google Fonts, sans-serif neutre, bonne lisibilité)
- Échelle (rem, base 16px) :
  - `--font-size-h1: 2.5rem` (40px)
  - `--font-size-h2: 1.75rem` (28px)
  - `--font-size-body: 1rem` (16px)
  - `--font-size-small: 0.875rem` (14px)

## 4. Espacements
- Système d'espacement en multiples de 8px (`--space-1: 8px` → `--space-8: 64px`)
- Pas de valeurs magiques en dur dans les composants

## 5. Composants clés (single-page)
- **Nav** : sticky ou non, ancres vers Menu / Horaires / Contact
- **Hero** : image ou photo du restaurant, accroche, CTA principal
- **Section Menu** : cartes ou liste par catégorie (entrées / plats / desserts)
- **Section Horaires** : tableau simple, jours ouverts/fermés visibles
- **Section Contact** : adresse, téléphone, lien Google Maps

## 6. Responsive
- Mobile-first
- Breakpoints : `--bp-tablet: 768px`, `--bp-desktop: 1200px`

## 7. Ce qui reste à décider avant génération
- [x] Palette réelle : validée telle quelle (section 2)
- [ ] Ambiance recherchée (référence visuelle : autre site, Instagram du resto, mood board) — reporté, non bloquant pour le Bloc 0
- [x] Présence ou non de photos plats/lieu : emplacements prévus dans le HTML/CSS, photos réelles à venir plus tard (placeholders visuels clairement marqués en attendant)
- [x] Typographie (section 3) : polices et échelle de tailles définies
