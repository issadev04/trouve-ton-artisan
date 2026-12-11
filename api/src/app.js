// Configuration de l'API Express
require("dotenv").config({ quiet: true });
const express = require("express");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const routes = require("./routes");
const verifierCleApi = require("./middlewares/cleApi");

const app = express();

// Sécurité
app.use(helmet()); // en-têtes HTTP de protection
app.use(cors({ origin: process.env.FRONT_URL })); // seul notre site est autorisé 

// En ligne, l'hébergeur passe par un relais : on lui fait confiance pour connaître l'adresse du visiteur
app.set("trust proxy", 1);

// Site React (fichiers construits par Vite)
const dossierSite = path.join(__dirname, "../../front/dist");
app.use(express.static(dossierSite));
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api")) return next();
  res.sendFile(path.join(dossierSite, "index.html")); // les pages React sont gérées par le navigateur
});

app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 })); // 300 requêtes max par 15 min
app.use(express.json({ limit: "10kb" })); // taille des données limitée

// Routes de l'API, protégées par la clé
app.use("/api", verifierCleApi, routes);

// Adresse inconnue
app.use((req, res) => {
  res.status(404).json({ message: "Adresse introuvable." });
});

// Erreur inattendue : le détail reste dans le terminal, jamais envoyé au visiteur
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Erreur du serveur." });
});

module.exports = app;
