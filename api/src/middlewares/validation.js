// Vérifie les données reçues avant de les utiliser
const { param, query, validationResult } = require('express-validator');

// Renvoie une erreur 400 si une règle n'est pas respectée
function verifier(req, res, next) {
  const erreurs = validationResult(req);
  if (!erreurs.isEmpty()) {
    return res.status(400).json({ message: 'Données invalides.', erreurs: erreurs.array() });
  }
  next();
}

const validerId = [param('id').isInt({ min: 1 }), verifier];

const validerListe = [
  query('categorie').optional().isInt({ min: 1 }),
  query('recherche').optional().isString().trim().isLength({ max: 100 }),
  verifier,
];

module.exports = { validerId, validerListe };