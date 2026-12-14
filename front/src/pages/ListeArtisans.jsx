// Liste des artisans, selon la catégorie ou la recherche
import { useParams, useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Message from '../components/Message.jsx'
import CarteArtisan from '../components/CarteArtisan.jsx'
import Erreur404 from './Erreur404.jsx'
import { useDonnees } from '../services/api.js'

function ListeArtisans() {
  const { id } = useParams()
  const [parametres] = useSearchParams()
  const nom = parametres.get('nom') ?? ''

  const filtre = id
    ? `categorie=${encodeURIComponent(id)}`
    : `recherche=${encodeURIComponent(nom)}`
  const {
    donnees: artisans,
    chargement,
    erreur,
  } = useDonnees(`/artisans?${filtre}`)
  const { donnees: categories } = useDonnees('/categories')

  const categorie = categories?.find(
    (element) => String(element.id_categorie) === id,
  )

  // Catégorie inexistante dans l'adresse
  if (id && categories && !categorie) return <Erreur404 />

  const titre = id
    ? (categorie?.nom_categorie ?? 'Artisans')
    : `Recherche : ${nom}`

  return (
    <>
      <Seo
        titre={titre}
        description={`${titre} : la liste des artisans de la région Auvergne-Rhône-Alpes.`}
      />

      <h1>{titre}</h1>
      <h2>Liste des artisans</h2>
      <Message chargement={chargement} erreur={erreur} />
      {artisans?.length === 0 && (
        <p className="text-center" role="status">
          Aucun artisan trouvé.
        </p>
      )}
      <div className="row g-4 justify-content-center liste">
        {artisans?.map((artisan) => (
          <div className="col-12 col-md-6" key={artisan.id_artisan}>
            <CarteArtisan artisan={artisan} />
          </div>
        ))}
      </div>
    </>
  )
}

export default ListeArtisans
