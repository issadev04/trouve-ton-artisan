// Page affichée quand l'adresse n'existe pas
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

function Erreur404() {
  return (
    <div className="text-center">
      <Seo
        titre="Page non trouvée"
        description="La page que vous avez demandée n'existe pas."
      />
      <img className="erreur__image" src="/image-404.png" alt="" />
      <h1>404 – Page non trouvée</h1>
      <p>La page que vous avez demandée n’existe pas.</p>
      <Link to="/">Retour à l’accueil</Link>
    </div>
  )
}

export default Erreur404
