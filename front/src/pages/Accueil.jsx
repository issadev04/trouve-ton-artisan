// Page d'accueil : les quatre étapes et les trois artisans du mois
import Seo from '../components/Seo.jsx'
import Message from '../components/Message.jsx'
import CarteArtisan from '../components/CarteArtisan.jsx'
import { useDonnees } from '../services/api.js'

function Accueil() {
  const { donnees: artisans, chargement, erreur } = useDonnees('/artisans/top')

  return (
    <>
      <Seo
        titre="Accueil"
        description="Trouvez un artisan de la région Auvergne-Rhône-Alpes et contactez-le facilement."
      />

      <section className="etapes">
        <h1>Comment trouver mon artisan ?</h1>
        <ol>
          <li>Choisir la catégorie d’artisanat dans le menu.</li>
          <li>Choisir un artisan.</li>
          <li>Le contacter via le formulaire de contact.</li>
          <li>
            Une réponse sera apportée sous <time dateTime="PT48H">48 h</time>.
          </li>
        </ol>
      </section>

      <section>
        <h2>Les trois artisans du mois</h2>
        <Message chargement={chargement} erreur={erreur} />
        <div className="row g-4 justify-content-center">
          {artisans?.map((artisan) => (
            <div className="col-12 col-md-6 col-lg-4" key={artisan.id_artisan}>
              <CarteArtisan artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Accueil
