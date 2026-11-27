# Cahier des charges — Trouve ton artisan

## 1. Contexte du projet

La région Auvergne-Rhône-Alpes souhaite créer une plateforme dédiée aux artisans de la région.

Le projet consiste à concevoir un site permettant aux particuliers de trouver un artisan et de lui demander des renseignements sur ses prestations ou ses tarifs par l’intermédiaire d’un formulaire de contact.

## 2. Objectifs du projet

- Permettre aux particuliers de rechercher un artisan.
- Présenter les informations relatives aux artisans.
- Faciliter la prise de contact avec un artisan.
- Soumettre les maquettes à la validation du commanditaire avant le développement.
- Développer une interface utilisant une API pour récupérer dynamiquement les données d’une base MySQL.

## 3. Besoins fonctionnels

### 3.1. Navigation et recherche

- Afficher un en-tête identique sur toutes les pages, avec le logo permettant de revenir à l’accueil.
- Proposer un menu de catégories alimenté par la base de données : Bâtiment, Services, Fabrication et Alimentation.
- Permettre la recherche d’artisans par leur nom.

### 3.2. Page d’accueil

- Présenter la rubrique « Comment trouver mon artisan ? » avec les quatre étapes numérotées prévues dans le brief.
- Mettre en avant trois artisans du mois avec leur nom, leur note sur cinq, leur spécialité et leur localisation.

### 3.3. Liste des artisans

- Afficher les artisans correspondant à une catégorie ou à une recherche.
- Présenter chaque artisan dans une fiche cliquable indiquant son nom, sa note sur cinq, sa spécialité et sa localisation.
- Permettre l’accès à la fiche complète de l’artisan depuis cette liste.

### 3.4. Fiche artisan et contact

- Afficher le nom, une image, la note, la spécialité, la localisation et une rubrique « À propos ».
- Afficher le site web de l’artisan lorsqu’il existe.
- Proposer un formulaire de contact comprenant le nom, l’adresse e-mail, l’objet et le message, permettant d’envoyer un e-mail à l’artisan.

### 3.5. Navigation complémentaire

- Afficher un pied de page identique sur toutes les pages, avec les liens vers les pages légales et les coordonnées de l’antenne de Lyon.
- Prévoir des pages légales temporaires avec un texte d’attente.
- Afficher une page 404 lorsqu’une adresse demandée ne correspond pas à une page du site.
