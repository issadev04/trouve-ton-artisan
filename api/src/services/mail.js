// Envoi des e-mails du formulaire de contact
const nodemailer = require("nodemailer");

const transporteur = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: process.env.MAIL_PORT === "465",
  auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASSWORD },
});

// Envoie à l'artisan le message d'un visiteur
function envoyerMessage(artisan, { nom, email, objet, message }) {
  return transporteur.sendMail({
    from: { name: "Trouve ton artisan", address: process.env.MAIL_USER },
    to: artisan.email,
    replyTo: { name: nom, address: email }, // l'artisan répond directement au visiteur
    subject: objet,
    text: `Message de ${nom} (${email}) :\n\n${message}`,
  });
}

module.exports = { envoyerMessage };
