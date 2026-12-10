// Modèles Sequelize : une définition par table de la base de données
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Categorie = sequelize.define("categorie", {
  id_categorie: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom_categorie: { type: DataTypes.STRING(50), allowNull: false },
});

const Specialite = sequelize.define("specialite", {
  id_specialite: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom_specialite: { type: DataTypes.STRING(50), allowNull: false },
});

const Artisan = sequelize.define("artisan", {
  id_artisan: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nom_artisan: { type: DataTypes.STRING(100), allowNull: false },
  ville: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: false },
  site_web: { type: DataTypes.STRING(255) },
  image: { type: DataTypes.STRING(255) },
  a_propos: { type: DataTypes.TEXT, allowNull: false },
  top: { type: DataTypes.BOOLEAN, allowNull: false },
  note: {
    type: DataTypes.DECIMAL(2, 1),
    allowNull: false,
    // MySQL renvoie la note sous forme de texte : on la convertit en nombre
    get() {
      return Number(this.getDataValue("note"));
    },
  },
});

// Une spécialité appartient à une seule catégorie
Categorie.hasMany(Specialite, {
  foreignKey: "id_categorie",
  as: "specialites",
});
Specialite.belongsTo(Categorie, {
  foreignKey: "id_categorie",
  as: "categorie",
});

// Un artisan a une seule spécialité
Specialite.hasMany(Artisan, { foreignKey: "id_specialite", as: "artisans" });
Artisan.belongsTo(Specialite, {
  foreignKey: "id_specialite",
  as: "specialite",
});

module.exports = { sequelize, Categorie, Specialite, Artisan };
