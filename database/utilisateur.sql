-- Création de l'utilisateur utilisé par l'API
-- Il peut seulement lire la base (SELECT) : l'API ne modifie jamais les données
-- Remplacer mot_de_passe par un mot de passe solide, à reporter dans DB_PASSWORD du fichier api/.env
USE trouve_ton_artisan;

CREATE USER IF NOT EXISTS 'artisan_api'@'localhost' IDENTIFIED BY 'mot_de_passe';
GRANT SELECT ON trouve_ton_artisan.* TO 'artisan_api'@'localhost';