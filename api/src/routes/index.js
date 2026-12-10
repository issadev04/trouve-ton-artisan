// Adresses (routes) de l'API
const express = require("express");
const controleur = require("../controllers/artisanController");
const { validerId, validerListe } = require("../middlewares/validation");

const router = express.Router();

router.get("/categories", controleur.listerCategories);
router.get("/artisans/top", controleur.listerArtisansDuMois);
router.get("/artisans", validerListe, controleur.listerArtisans);
router.get("/artisans/:id", validerId, controleur.afficherArtisan);

module.exports = router;
