// En-tête présent sur toutes les pages : logo, menu et recherche
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDonnees } from "../services/api.js";

function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [recherche, setRecherche] = useState("");
  const { donnees: categories } = useDonnees("/categories");
  const navigate = useNavigate();

  function rechercher(evenement) {
    evenement.preventDefault();
    const nom = recherche.trim();
    if (nom) {
      setMenuOuvert(false);
      navigate(`/recherche?nom=${encodeURIComponent(nom)}`);
    }
  }

  return (
    <header className="entete">
      <div className="entete__barre">
        <Link to="/" onClick={() => setMenuOuvert(false)}>
          <img
            className="entete__logo"
            src="/Logo.png"
            alt="Trouve ton artisan, retour à l'accueil"
          />
        </Link>
        <button
          type="button"
          className="btn btn-primary d-lg-none"
          aria-expanded={menuOuvert}
          aria-controls="menu"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          <span aria-hidden="true">{menuOuvert ? "✕" : "☰"}</span>{" "}
          {menuOuvert ? "Fermer" : "Menu"}
        </button>
      </div>

      <nav
        id="menu"
        className={`entete__menu ${menuOuvert ? "entete__menu--ouvert" : ""}`}
        aria-label="Catégories"
      >
        <ul>
          {categories?.map((categorie) => (
            <li key={categorie.id_categorie}>
              <NavLink
                to={`/categorie/${categorie.id_categorie}`}
                onClick={() => setMenuOuvert(false)}
              >
                {categorie.nom_categorie}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <form className="entete__recherche" role="search" onSubmit={rechercher}>
        <input
          type="search"
          name="recherche"
          className="form-control"
          aria-label="Rechercher un artisan par son nom"
          placeholder="Rechercher un artisan"
          maxLength={100}
          value={recherche}
          onChange={(evenement) => setRecherche(evenement.target.value)}
        />
      </form>
    </header>
  );
}

export default Header;
