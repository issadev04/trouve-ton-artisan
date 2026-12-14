// Pied de page présent sur toutes les pages
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="pied">
      <div className="container pied__contenu">
        <nav aria-label="Pages légales">
          <ul className="pied__liens">
            <li>
              <Link to="/mentions-legales">Mentions légales</Link>
            </li>
            <li>
              <Link to="/donnees-personnelles">Données personnelles</Link>
            </li>
            <li>
              <Link to="/accessibilite">Accessibilité</Link>
            </li>
            <li>
              <Link to="/cookies">Cookies</Link>
            </li>
          </ul>
        </nav>
        <address>
          <strong>Contact - Lyon</strong>
          <span>101 cours Charlemagne</span>
          <span>CS 20033</span>
          <span>69269 LYON CEDEX 02</span>
          <span>France</span>
          <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
        </address>
      </div>
    </footer>
  )
}

export default Footer
