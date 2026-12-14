// Adresses (routes) de l'API
const express = require('express')
const { rateLimit } = require('express-rate-limit')
const controleur = require('../controllers/artisanController')
const {
  validerId,
  validerListe,
  validerContact,
} = require('../middlewares/validation')

const router = express.Router()

// Anti-spam : 5 messages maximum par visiteur toutes les 15 minutes
const limiteContact = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: 'Trop de messages envoyés. Réessayez plus tard.' },
})

router.get('/categories', controleur.listerCategories)
router.get('/artisans/top', controleur.listerArtisansDuMois)
router.get('/artisans', validerListe, controleur.listerArtisans)
router.get('/artisans/:id', validerId, controleur.afficherArtisan)
router.post(
  '/artisans/:id/contact',
  limiteContact,
  validerContact,
  controleur.contacterArtisan,
)

module.exports = router
