# Suivi des contrôles d'accessibilité — Trouve ton artisan

## 1. Objectif

Ce document permet de suivre les vérifications d'accessibilité du site Trouve ton artisan conformément aux exigences WCAG 2.1 du cahier des charges.

Les contrôles sont réalisés progressivement, depuis les maquettes Figma jusqu'au site développé.

## 2. Périmètre des vérifications

Trois supports sont concernés :

- Mobile
- Tablette
- Ordinateur

Les vérifications sont réparties en deux phases :

- **Phase 1 :** contrôles visuels réalisables sur les maquettes Figma.
- **Phase 2 :** contrôles techniques réalisables après développement.

## 3. Suivi des maquettes

Les contrôles sont réalisés séparément sur chaque support.

| Référence WCAG 2.1 | Critère | Mobile | Tablette | Ordinateur |
|---|---|---|---|---|
| 1.4.3 | Contraste minimum | À vérifier | En cours | À vérifier |
| 1.4.4 | Redimensionnement du texte | À vérifier | À vérifier | À vérifier |
| 1.4.10 | Redistribution du contenu | À vérifier | À vérifier | À vérifier |
| 1.3.1 | Informations et relations | À vérifier | À vérifier | À vérifier |
| 2.4.6 | Titres et étiquettes | À vérifier | À vérifier | À vérifier |

**Important :** certains critères nécessitent le site développé pour être vérifiés complètement. Une maquette Figma ne permet pas de confirmer à elle seule la conformité WCAG.

## 4. Suivi des preuves

Les captures et résultats seront conservés dans le dossier `preuves`, classés par support.

| Référence | Vérification | Résultat | Fichier de preuve |
|---|---|---|---|
| TAB-001 | Contrastes | À vérifier | À compléter |
| TAB-002 | Lisibilité | À vérifier | À compléter |
| TAB-003 | Formulaires | À vérifier | À compléter |

## 5. Contrôles techniques après développement

Les contrôles suivants seront réalisés sur le site développé :

- Navigation au clavier.
- Visibilité de l'indicateur de focus.
- Compatibilité avec les lecteurs d'écran.
- Textes alternatifs des images.
- Structure sémantique HTML.
- Identification des champs et messages d'erreur.
- Vérification des contrastes.
- Adaptation aux différentes tailles d'écran.

Outils prévus :

- axe DevTools.
- Lighthouse.
- Validateur HTML du W3C.

## 6. Suivi des anomalies

| Référence | Anomalie | Support | Correction | Statut |
|---|---|---|---|---|
| — | Aucune anomalie enregistrée pour le moment | — | — | — |

## 7. Bilan

Le bilan final sera complété après les contrôles des trois supports et les audits techniques du site développé.

Les résultats distingueront les critères conformes, les anomalies corrigées et les éventuels points restant à améliorer.