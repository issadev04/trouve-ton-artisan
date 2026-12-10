// Limite l'accès à l'API : seule l'application connaît la clé
function verifierCleApi(req, res, next) {
  const cleAttendue = process.env.API_KEY;

  if (!cleAttendue || req.get('x-api-key') !== cleAttendue) {
    return res.status(401).json({ message: 'Accès refusé.' });
  }
  next();
}

module.exports = verifierCleApi;