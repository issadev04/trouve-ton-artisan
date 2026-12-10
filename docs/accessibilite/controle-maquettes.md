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
| 1.4.3 | Contraste minimum | Conforme | Conforme | Conforme |
| 1.4.4 | Redimensionnement du texte | Conforme | Conforme | Conforme |
| 1.4.10 | Redistribution du contenu | Conforme | Conforme | Conforme |
| 1.3.1 | Informations et relations | Conforme | Conforme | Conforme |
| 2.4.6 | Titres et étiquettes | Conforme | Conforme | Conforme |

**Important :** certains critères nécessitent le site développé pour être vérifiés complètement. Une maquette Figma ne permet pas de confirmer à elle seule la conformité WCAG.

## 4. Suivi des preuves

Les captures et résultats sont conservés dans le dossier `docs/accessibilite`.

| Référence | Vérification | Résultat | Fichier de preuve |
|---|---|---|---|
| TAB-001 | Contrastes | Conforme | lighthouse-accueil.png |
| TAB-002 | Lisibilité | Conforme | Test manuel : zoom à 200 % |
| TAB-003 | Formulaires | Conforme | lighthouse-fiche.png |

## 5. Contrôles techniques après développement

| Contrôle | Outil | Résultat |
|---|---|---|
| Navigation au clavier | Test manuel | Conforme |
| Focus visible | Test manuel | Conforme |
| Textes alternatifs | Lighthouse | Conforme |
| Structure HTML | Validateur W3C | Conforme |
| Champs et messages d'erreur | Test manuel | Conforme |
| Contrastes | Lighthouse | Conforme |
| Tailles d'écran | Test manuel | Conforme |
| Lecteur d'écran | - | Non testé |

## 6. Suivi des anomalies

| Anomalie | Correction | Statut |
|---|---|---|
| Texte du pied de page coupé sur ordinateur | Largeur d'affichage modifiée | Corrigé |
| Contour des champs trop pâle | Contour bleu foncé ajouté | Corrigé |
| Titre mal coupé sur mobile | Lignes équilibrées | Corrigé |

## 7. Bilan
Les 3 pages testées ont obtenu 100/100 sur Lighthouse, aucune erreur sur W3C.
J'ai corrigé le Footer, le contour des champs, le titre sur mobile.
Il me reste à tester avec un lecteur d'écran.