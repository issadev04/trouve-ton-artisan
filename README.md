# Trouve ton artisan

Site pour les personnes qui recherchent un artisan en Auvergne-Rhône-Alpes.

- Site en ligne : https://issadev04.alwaysdata.net
- Maquettes Figma : https://www.figma.com/design/OQgdzq2fQePHPM3ujYOt9w/Maquettes-%E2%80%93-Trouve-ton-artisan?node-id=0-1&t=QubgaN9zyOInJ6Cb-1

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

1. `database/creation.sql`
2. `database/alimentation.sql`

Puis créer un utilisateur qui peut seulement lire la base :

```sql
CREATE USER 'artisan_api'@'localhost' IDENTIFIED BY 'mot_de_passe';
GRANT SELECT ON trouve_ton_artisan.* TO 'artisan_api'@'localhost';
```

### 3. API

```
cd api
npm install
```

Copier `.env.example` en `.env`, puis le remplir.

Les messages ne partent pas réellement chez les artisans, ils arrivent dans Ethereal, une boîte de test. Il faut créer un compte gratuit sur Ethereal pour avoir les identifiants à placer dans les champs MAIL_ du .env et pour pouvoir faire des tests.

### 4. Site React

```
cd front
npm install
```

Copier `.env.example` en `.env`, et mettre la même clé que dans l'API.

## Lancement

Dans deux terminaux :

```
cd api
npm run dev
```

```
cd front
npm run dev
```

Puis ouvrir http://localhost:5173

## Mise en ligne

- Site hébergé sur alwaysdata ( dans l'offre gratuite )
- Base importée avec phpMyAdmin.
- React construit sur PC ( npm run build ) puis envoyé au serveur tandis que l'API utilise Node.js pour fonctionneer.