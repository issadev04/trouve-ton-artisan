import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Accueil from './pages/Accueil.jsx'
import ListeArtisans from './pages/ListeArtisans.jsx'
import FicheArtisan from './pages/FicheArtisan.jsx'
import PageLegale from './pages/PageLegale.jsx'
import Erreur404 from './pages/Erreur404.jsx'

function App() {
  const { pathname } = useLocation()

  // Remonte en haut à chaque changement de page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="lien-evitement" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="container" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/categorie/:id" element={<ListeArtisans />} />
          <Route path="/recherche" element={<ListeArtisans />} />
          <Route path="/artisan/:id" element={<FicheArtisan />} />
          <Route
            path="/mentions-legales"
            element={<PageLegale titre="Mentions légales" />}
          />
          <Route
            path="/donnees-personnelles"
            element={<PageLegale titre="Données personnelles" />}
          />
          <Route
            path="/accessibilite"
            element={<PageLegale titre="Accessibilité" />}
          />
          <Route path="/cookies" element={<PageLegale titre="Cookies" />} />
          <Route path="*" element={<Erreur404 />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
