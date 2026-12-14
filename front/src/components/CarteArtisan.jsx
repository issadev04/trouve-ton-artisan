// Petite fiche d'un artisan : toute la carte est cliquable
import { Link } from 'react-router-dom'
import Note from './Note.jsx'

function CarteArtisan({ artisan }) {
  return (
    <article className="card carte">
      <h3 className="carte__nom">
        <Link to={`/artisan/${artisan.id_artisan}`} className="stretched-link">
          {artisan.nom_artisan}
        </Link>
      </h3>
      <Note valeur={artisan.note} />
      <p>Spécialité : {artisan.specialite.nom_specialite}</p>
      <p>Localisation : {artisan.ville}</p>
    </article>
  )
}

export default CarteArtisan
