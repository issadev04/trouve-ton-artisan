-- Suppression de l'ancienne base, pour pouvoir relancer le script sans erreur
DROP DATABASE IF EXISTS trouve_ton_artisan;

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS trouve_ton_artisan
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE trouve_ton_artisan;

-- Table des catégories (Bâtiment, Services...)
CREATE TABLE categorie (
  id_categorie INT AUTO_INCREMENT PRIMARY KEY,
  nom_categorie VARCHAR(50) NOT NULL UNIQUE
);

-- Table des spécialités : chacune appartient à une seule catégorie
CREATE TABLE specialite (
  id_specialite INT AUTO_INCREMENT PRIMARY KEY,
  nom_specialite VARCHAR(50) NOT NULL UNIQUE,
  id_categorie INT NOT NULL,
  FOREIGN KEY (id_categorie) REFERENCES categorie (id_categorie)
);

-- Table des artisans : chacun a une seule spécialité
CREATE TABLE artisan (
  id_artisan INT AUTO_INCREMENT PRIMARY KEY,
  nom_artisan VARCHAR(100) NOT NULL,
  ville VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  site_web VARCHAR(255),
  image VARCHAR(255),
  a_propos TEXT NOT NULL,
  top BOOLEAN NOT NULL DEFAULT FALSE,
  note DECIMAL(2,1) NOT NULL CHECK (note BETWEEN 0 AND 5),
  id_specialite INT NOT NULL,
  FOREIGN KEY (id_specialite) REFERENCES specialite (id_specialite)
);