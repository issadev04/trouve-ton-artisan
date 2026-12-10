// Connexion à la base de données MySQL avec Sequelize
require('dotenv').config({ quiet: true });
const { Sequelize } = require('sequelize');

// En ligne : connexion chiffrée (SSL). En local : pas de réseau, donc pas de risque.
const dialectOptions =
  process.env.DB_SSL === 'true'
    ? { ssl: { rejectUnauthorized: true } }
    : { allowPublicKeyRetrieval: true };

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions,
    logging: false,
    // Nos tables n'ont pas de colonnes createdAt / updatedAt
    define: { timestamps: false, freezeTableName: true },
  }
);

module.exports = sequelize;