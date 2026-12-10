// Démarrage de l'API
const app = require("./src/app");
const { sequelize } = require("./src/models");

const PORT = process.env.PORT || 3001;

async function demarrer() {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () =>
      console.log(`API démarrée sur http://localhost:${PORT}`),
    );
  } catch (erreur) {
    console.error("Connexion à la base impossible :", erreur.message);
    process.exit(1);
  }
}

demarrer();
