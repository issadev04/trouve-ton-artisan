// Fiche complète d'un artisan, avec le formulaire de contact
import { useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Message from '../components/Message.jsx'
import Note from '../components/Note.jsx'
import FormulaireContact from '../components/FormulaireContact.jsx'
import Erreur404 from './Erreur404.jsx'
import { useDonnees } from '../services/api.js'

function FicheArtisan() {
  const { id } = useParams()
  const {
    donnees: artisan,
    chargement,
    erreur,
  } = useDonnees(`/artisans/${encodeURIComponent(id)}`)

  // Artisan inexistant (404) ou adresse incorrecte (400)
  if (erreur?.statut === 404 || erreur?.statut === 400) return <Erreur404 />
  if (!artisan) return <Message chargement={chargement} erreur={erreur} />

  return (
    <div className="fiche">
      <Seo
        titre={artisan.nom_artisan}
        description={`${artisan.nom_artisan}, ${artisan.specialite.nom_specialite} à ${artisan.ville}. Contactez cet artisan en ligne.`}
      />

      <div className="row g-4 align-items-start justify-content-between">
        <div className="col-12 col-lg-6">
          <img
            className="fiche__image"
            src={`/images/${artisan.image ?? 'artisan.svg'}`}
            alt=""
          />
        </div>
        <div className="col-12 col-lg-5">
          <div className="card carte">
            <h1 className="carte__nom">{artisan.nom_artisan}</h1>
            <Note valeur={artisan.note} />
            <p>Spécialité : {artisan.specialite.nom_specialite}</p>
            <p>Localisation : {artisan.ville}</p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-start">À propos</h2>
        <p>{artisan.a_propos}</p>
        {artisan.site_web && (
          <p>
            <a
              href={artisan.site_web}
              target="_blank"
              rel="noopener noreferrer"
            >
              {artisan.site_web.replace('https://', '')}
              <span className="visually-hidden"> (nouvelle fenêtre)</span>
            </a>
          </p>
        )}
      </section>

      <section>
        <h2>Formulaire de contact</h2>
        <FormulaireContact idArtisan={artisan.id_artisan} />
      </section>
    </div>
  )
}

export default FicheArtisan
