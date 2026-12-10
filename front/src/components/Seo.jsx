// Titre et description de la page, pour les moteurs de recherche
import { useEffect } from 'react'

function Seo({ titre, description }) {
  useEffect(() => {
    document.title = `${titre} | Trouve ton artisan`
    document.querySelector('meta[name="description"]').content = description
  }, [titre, description])

  return null
}

export default Seo
