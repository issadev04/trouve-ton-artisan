# Trouve ton artisan

Site pour les personnes qui recherchent un artisan en Auvergne-Rhône-Alpes.

- Site en ligne : https://issadev04.alwaysdata.net
- Maquettes Figma : https://www.figma.com/design/OQgdzq2fQePHPM3ujYOt9w/Maquettes-%E2%80%93-Trouve-ton-artisan?node-id=0-1

## Technologies

- Front : React, React Router, Bootstrap, Sass (Vite)
- API : Node.js, Express, Sequelize
- Base de données : MySQL

## Prérequis

- Node.js 24 et npm
- MySQL 8 ou plus
- Git

## Installation

### 1. Récupérer le projet

```
git clone https://github.com/issadev04/trouve-ton-artisan.git
cd trouve-ton-artisan
```

### 2. Base de données

Exécuter dans l'ordre, avec MySQL Workbench :

1. `database/creation.sql` : crée la base et les tables
2. `database/alimentation.sql` : ajoute les catégories, les spécialités et les artisans
3. `database/utilisateur.sql` : crée l'utilisateur `artisan_api`, qui peut seulement lire la base

Avant d'exécuter `utilisateur.sql`, remplacer `mot_de_passe` par un mot de passe solide.

### 3. API

```
cd api
npm install
```

Copier `.env.example` en `.env`, puis le remplir :

- `DB_USER` et `DB_PASSWORD` : l'utilisateur `artisan_api` et le mot de passe choisi à l'étape 2
- `API_KEY` : une clé secrète, au choix
- `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER` et `MAIL_PASSWORD` : les identifiants Ethereal

Les messages du formulaire de contact ne partent pas réellement chez les artisans : ils arrivent dans Ethereal, une boîte mail de test. Il faut créer un compte gratuit sur Ethereal pour obtenir ces identifiants.

### 4. Site React

```
cd ../front
npm install
```

Copier `.env.example` en `.env`, et mettre la même clé que dans l'API.

Le logo, les favicons, les images et la police sont dans `front/public/` : avec Vite, les fichiers de ce dossier sont servis tels quels à la racine du site (par exemple `/logo.png`).

## Lancement

Dans deux terminaux, depuis la racine du projet :

```
cd api
npm run dev
```

```
cd front
npm run dev
```

Puis ouvrir http://localhost:5173

## Routes de l'API

Toutes les routes demandent l'en-tête `x-api-key` avec la clé de l'API.

| Méthode | Route | Rôle |
| --- | --- | --- |
| GET | `/api/categories` | Liste des catégories du menu |
| GET | `/api/artisans/top` | Les trois artisans du mois |
| GET | `/api/artisans?categorie=1` | Artisans d'une catégorie |
| GET | `/api/artisans?recherche=nom` | Recherche d'artisans par leur nom |
| GET | `/api/artisans/:id` | Fiche complète d'un artisan |
| POST | `/api/artisans/:id/contact` | Envoi du formulaire de contact à l'artisan |

Codes d'erreur : 400 (données invalides), 401 (clé absente ou incorrecte), 404 (artisan ou adresse introuvable), 429 (trop de requêtes), 500 (erreur du serveur).

## Tests

- **Postman** : importer `docs/postman/trouve-ton-artisan.postman_collection.json`, puis créer un environnement avec deux variables : `base_url` (`http://localhost:3001/api`) et `api_key` (la clé de l'API). Lancer la collection avec **Run** : les 18 tests passent (voir `docs/postman/resultats-tests-postman.png`).
- **autocannon** : test de vitesse de l'API, résultats dans `docs/autocannon/resultats-autocannon.md`.

## Mise en ligne

- Site, API et base de données hébergés sur alwaysdata (offre gratuite).
- Base importée avec phpMyAdmin.
- Site React construit sur PC (`npm run build`), puis envoyé sur le serveur : l'API Node.js sert aussi les pages du site.