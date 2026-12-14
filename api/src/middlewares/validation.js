// Vérifie les données reçues avant de les utiliser
const { body, param, query, validationResult } = require('express-validator')

// Renvoie une erreur 400 si une règle n'est pas respectée
function verifier(req, res, next) {
  const erreurs = validationResult(req)
  if (!erreurs.isEmpty()) {
    return res
      .status(400)
      .json({ message: 'Données invalides.', erreurs: erreurs.array() })
  }
  next()
}

const validerId = [param('id').isInt({ min: 1 }), verifier]

const validerListe = [
  query('categorie').optional().isInt({ min: 1 }),
  query('recherche').optional().isString().trim().isLength({ max: 100 }),
  verifier,
]

const validerContact = [
  param('id').isInt({ min: 1 }),
  body('nom').isString().trim().isLength({ min: 1, max: 100 }),
  body('email').isString().trim().isEmail().isLength({ max: 255 }),
  body('objet').isString().trim().isLength({ min: 1, max: 150 }),
  body('message').isString().trim().isLength({ min: 1, max: 2000 }),
  verifier,
]

module.exports = { validerId, validerListe, validerContact }
