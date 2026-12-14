// Note sur cinq, en chiffres et en étoiles
function Note({ valeur }) {
  const pleines = Math.round(valeur)

  return (
    <p>
      Note : {valeur.toLocaleString('fr-FR')}/5{' '}
      <span aria-hidden="true">
        {'★'.repeat(pleines) + '☆'.repeat(5 - pleines)}
      </span>
    </p>
  )
}

export default Note
