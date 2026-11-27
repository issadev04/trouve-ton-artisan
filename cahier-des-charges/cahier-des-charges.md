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

## 4. Contraintes du projet

### 4.1. Contraintes fonctionnelles et techniques

- Faire valider les maquettes par le commanditaire avant de commencer le développement.
- Concevoir les maquettes avec Figma pour les formats mobile, tablette et ordinateur.
- Développer l’interface avec ReactJS, Bootstrap et Sass.
- Développer une API avec Node.js, Express et Sequelize pour accéder à une base MySQL ou MariaDB.
- Limiter l’accès à l’API à l’application. La base de données doit être interrogée uniquement par l’API.
- Utiliser Git et GitHub pour le versionnement et héberger le site.

### 4.2. Contraintes graphiques et ergonomiques

- Respecter l’identité graphique fournie : police Graphik, logo, favicon et palette de couleurs.
- Concevoir le site en priorité pour mobile et l’adapter aux différentes tailles d’écran.
- Proposer une navigation simple et accessible, conformément à la norme WCAG 2.1.

### 4.3. Contraintes de qualité et de sécurité

- Appliquer les bonnes pratiques de sécurité à l’application et à l’API.
- Maintenir un code propre, commenté et correctement indenté.
- Vérifier la conformité du code à l’aide des validateurs W3C.
- Prévoir un titre et une description pour le référencement des pages.

## 5. Livrables attendus

### 5.1. Dossier de présentation au format PDF

Le dossier final devra comprendre :

- Une page de garde, un sommaire, un en-tête et un pied de page.
- Le contexte du projet : présentation du commanditaire, besoins, contraintes et livrables.
- Les captures d’écran des maquettes Figma et le lien vers les maquettes complètes.
- La présentation de la base de données : MCD et MLD.
- La liste des mesures de sécurité mises en place, avec leur mise en œuvre et leur intérêt.
- La description de la veille de sécurité, des vulnérabilités éventuellement trouvées et des corrections apportées.
- Le lien vers le dépôt GitHub.
- Le lien vers le site accessible en ligne.

### 5.2. Dépôt GitHub

Le dépôt devra contenir :

- Le code source du projet.
- Le script SQL de création de la base de données.
- Le script SQL d’alimentation de la base de données.
- Un fichier `README.md` à la racine, précisant les prérequis et les instructions d’installation et de lancement.
