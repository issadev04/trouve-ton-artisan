// Formulaire qui envoie un e-mail à l'artisan
import { useState } from 'react'
import { appelerApi } from '../services/api.js'

function FormulaireContact({ idArtisan }) {
  const [etat, setEtat] = useState('pret') // pret, envoi, succes ou erreur
  const [message, setMessage] = useState('')

  async function envoyer(evenement) {
    evenement.preventDefault()
    const formulaire = evenement.currentTarget
    const champs = Object.fromEntries(new FormData(formulaire))

    setEtat('envoi')
    try {
      const reponse = await appelerApi(`/artisans/${idArtisan}/contact`, {
        method: 'POST',
        body: JSON.stringify(champs),
      })
      setEtat('succes')
      setMessage(reponse.message)
      formulaire.reset()
    } catch (erreur) {
      setEtat('erreur')
      setMessage(
        erreur.statut
          ? erreur.message
          : 'Le message n’a pas pu être envoyé. Réessayez plus tard.',
      )
    }
  }

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <p className="text-center">Tous les champs sont obligatoires.</p>

      <label className="form-label" htmlFor="nom">
        Nom
      </label>
      <input
        className="form-control"
        id="nom"
        name="nom"
        autoComplete="name"
        maxLength={100}
        required
      />

      <label className="form-label" htmlFor="email">
        E-mail
      </label>
      <input
        className="form-control"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={255}
        required
      />

      <label className="form-label" htmlFor="objet">
        Objet
      </label>
      <input
        className="form-control"
        id="objet"
        name="objet"
        maxLength={150}
        required
      />

      <label className="form-label" htmlFor="message">
        Message
      </label>
      <textarea
        className="form-control"
        id="message"
        name="message"
        rows={5}
        maxLength={2000}
        required
      />

      <button
        type="submit"
        className="btn btn-primary"
        disabled={etat === 'envoi'}
      >
        {etat === 'envoi' ? 'Envoi…' : 'Envoyer'}
      </button>

      <p role="status" className={etat === 'erreur' ? 'text-danger' : ''}>
        {(etat === 'succes' || etat === 'erreur') && message}
      </p>
    </form>
  )
}

export default FormulaireContact
