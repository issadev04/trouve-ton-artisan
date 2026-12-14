// Message affiché pendant un chargement ou en cas d'erreur
function Message({ chargement, erreur }) {
  if (chargement)
    return (
      <p className="text-center" role="status">
        Chargement…
      </p>
    )
  if (erreur)
    return (
      <p className="text-center text-danger" role="alert">
        Une erreur est survenue. Réessayez plus tard.
      </p>
    )
  return null
}

export default Message
