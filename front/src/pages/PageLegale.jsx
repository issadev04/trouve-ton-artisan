// Page légale, en attente de son contenu
import Seo from '../components/Seo.jsx'

function PageLegale({ titre }) {
  return (
    <>
      <Seo titre={titre} description={`${titre} du site Trouve ton artisan.`} />
      <h1 className="text-start">{titre}</h1>
      <p>Page en construction</p>
    </>
  )
}

export default PageLegale
