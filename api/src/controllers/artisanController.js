// Fonctions qui lisent les données et les renvoient au site
const { Op } = require('sequelize');
const { Categorie, Specialite, Artisan } = require('../models');
const { envoyerMessage } = require('../services/mail');

// Champs affichés sur une carte d'artisan
const CHAMPS_CARTE = ['id_artisan', 'nom_artisan', 'ville', 'note'];

// GET /api/categories : les catégories du menu
async function listerCategories(req, res) {
  const categories = await Categorie.findAll({ order: ['id_categorie'] });
  res.json(categories);
}

// GET /api/artisans/top : les trois artisans du mois
async function listerArtisansDuMois(req, res) {
  const artisans = await Artisan.findAll({
    attributes: CHAMPS_CARTE,
    where: { top: true },
    include: { model: Specialite, as: 'specialite' },
    order: ['nom_artisan'],
    limit: 3,
  });
  res.json(artisans);
}

// GET /api/artisans?categorie=1&recherche=pain : liste filtrée
async function listerArtisans(req, res) {
  const { categorie, recherche } = req.query;

  const artisans = await Artisan.findAll({
    attributes: CHAMPS_CARTE,
    where: recherche ? { nom_artisan: { [Op.substring]: recherche } } : {},
    include: {
      model: Specialite,
      as: 'specialite',
      required: true,
      where: categorie ? { id_categorie: categorie } : {},
    },
    order: ['nom_artisan'],
  });
  res.json(artisans);
}

// GET /api/artisans/:id : la fiche complète (sans l'e-mail, qui reste privé)
async function afficherArtisan(req, res) {
  const artisan = await Artisan.findByPk(req.params.id, {
    attributes: { exclude: ['email'] },
    include: {
      model: Specialite,
      as: 'specialite',
      include: { model: Categorie, as: 'categorie' },
    },
  });

  if (!artisan) {
    return res.status(404).json({ message: 'Artisan introuvable.' });
  }
  res.json(artisan);
}

// POST /api/artisans/:id/contact : envoie le message du visiteur à l'artisan
async function contacterArtisan(req, res) {
  const artisan = await Artisan.findByPk(req.params.id);

  if (!artisan) {
    return res.status(404).json({ message: 'Artisan introuvable.' });
  }

  await envoyerMessage(artisan, req.body);
  res.status(201).json({ message: 'Votre message a bien été envoyé.' });
}

module.exports = {
  listerCategories,
  listerArtisansDuMois,
  listerArtisans,
  afficherArtisan,
  contacterArtisan,
};