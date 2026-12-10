// Appels à l'API
import { useEffect, useState } from 'react'

const URL_API = import.meta.env.VITE_API_URL
const CLE_API = import.meta.env.VITE_API_KEY

// Envoie une requête à l'API et renvoie la réponse
export async function appelerApi(chemin, options = {}) {
  const reponse = await fetch(URL_API + chemin, {
    ...options,
    headers: { 'Content-Type': 'application/json', 'x-api-key': CLE_API },
  })
  const donnees = await reponse.json()

  if (!reponse.ok) {
    const erreur = new Error(donnees.message)
    erreur.statut = reponse.status
    throw erreur
  }
  return donnees
}

// Charge des données et indique si elles sont en cours de chargement
export function useDonnees(chemin) {
  const [resultat, setResultat] = useState({})

  useEffect(() => {
    let actif = true // évite d'afficher une réponse arrivée trop tard

    appelerApi(chemin)
      .then((donnees) => actif && setResultat({ chemin, donnees }))
      .catch((erreur) => actif && setResultat({ chemin, erreur }))

    return () => {
      actif = false
    }
  }, [chemin])

  if (resultat.chemin !== chemin) {
    return { chargement: true }
  }
  return resultat
}
