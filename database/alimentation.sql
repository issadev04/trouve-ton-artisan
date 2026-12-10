-- Alimentation de la base de données : jeu d'essai fourni avec le devoir
USE trouve_ton_artisan;

-- Les 4 catégories
INSERT INTO categorie (id_categorie, nom_categorie) VALUES
  (1, 'Bâtiment'),
  (2, 'Services'),
  (3, 'Fabrication'),
  (4, 'Alimentation');

-- Les spécialités, rattachées à leur catégorie
INSERT INTO specialite (id_specialite, nom_specialite, id_categorie) VALUES
  (1, 'Chauffagiste', 1),
  (2, 'Électricien', 1),
  (3, 'Menuisier', 1),
  (4, 'Plombier', 1),
  (5, 'Coiffeur', 2),
  (6, 'Fleuriste', 2),
  (7, 'Toiletteur', 2),
  (8, 'Webdesign', 2),
  (9, 'Bijoutier', 3),
  (10, 'Couturier', 3),
  (11, 'Ferronnier', 3),
  (12, 'Boucher', 4),
  (13, 'Boulanger', 4),
  (14, 'Chocolatier', 4),
  (15, 'Traiteur', 4);

-- Texte de présentation, identique pour tous dans le jeu d'essai
SET @a_propos = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin.';

-- Les artisans, rattachés à leur spécialité
INSERT INTO artisan (nom_artisan, ville, email, site_web, a_propos, top, note, id_specialite) VALUES
  ('Boucherie Dumont', 'Lyon', 'boucherie.dumond@gmail.com', NULL, @a_propos, FALSE, 4.5, 12),
  ('Au pain chaud', 'Montélimar', 'aupainchaud@hotmail.com', NULL, @a_propos, TRUE, 4.8, 13),
  ('Chocolaterie Labbé', 'Lyon', 'chocolaterie-labbe@gmail.com', 'https://chocolaterie-labbe.fr', @a_propos, TRUE, 4.9, 14),
  ('Traiteur Truchon', 'Lyon', 'contact@truchon-traiteur.fr', 'https://truchon-traiteur.fr', @a_propos, FALSE, 4.1, 15),
  ('Orville Salmons', 'Evian', 'o-salmons@live.com', NULL, @a_propos, TRUE, 5.0, 1),
  ('Mont Blanc Électricité', 'Chamonix', 'contact@mont-blanc-electricite.com', 'https://mont-blanc-electricite.com', @a_propos, FALSE, 4.5, 2),
  ('Boutot & fils', 'Bourg-en-Bresse', 'boutot-menuiserie@gmail.com', 'https://boutot-menuiserie.com', @a_propos, FALSE, 4.7, 3),
  ('Vallis Bellemare', 'Vienne', 'v.bellemare@gmail.com', 'https://plomberie-bellemare.com', @a_propos, FALSE, 4.0, 4),
  ('Claude Quinn', 'Aix-les-Bains', 'claude.quinn@gmail.com', NULL, @a_propos, FALSE, 4.2, 9),
  ('Amitee Lécuyer', 'Annecy', 'a.amitee@hotmail.com', 'https://lecuyer-couture.com', @a_propos, FALSE, 4.5, 10),
  ('Ernest Carignan', 'Le Puy-en-Velay', 'e-carigan@hotmail.com', NULL, @a_propos, FALSE, 5.0, 11),
  ('Royden Charbonneau', 'Saint-Priest', 'r.charbonneau@gmail.com', NULL, @a_propos, FALSE, 3.8, 5),
  ('Leala Dennis', 'Chambéry', 'l.dennos@hotmail.fr', 'https://coiffure-leala-chambery.fr', @a_propos, FALSE, 3.8, 5),
  ('C''est sup''hair', 'Romans-sur-Isère', 'sup-hair@gmail.com', 'https://sup-hair.fr', @a_propos, FALSE, 4.1, 5),
  ('Le monde des fleurs', 'Annonay', 'contact@le-monde-des-fleurs-annonay.fr', 'https://le-monde-des-fleurs-annonay.fr', @a_propos, FALSE, 4.6, 6),
  ('Valérie Laderoute', 'Valence', 'v-laredoute@gmail.com', NULL, @a_propos, FALSE, 4.5, 7),
  ('CM Graphisme', 'Valence', 'contact@cm-graphisme.com', 'https://cm-graphisme.com', @a_propos, FALSE, 4.4, 8);