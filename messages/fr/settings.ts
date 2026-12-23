import type { Messages } from "..";

export const settings = {
  profile: "Profil",
  name: "Nom",
  email: "E-mail",
  phone: "Téléphone (facultatif)",
  team: "Équipe (facultatif)",
  save: "Enregistrer",
  saved: "Votre profil est enregistré",
  notifications: "Notifications",
  alerts: {
    payments: { name: "Paiements", text: "Dépôts, retraits, cartes et factures." },
    prices: { name: "Prix", text: "Fortes variations des cryptos que vous suivez." },
    news: { name: "Actualités", text: "Nouveaux articles." },
    security: { name: "Sécurité", text: "Connexions, paiements refusés et assistance." },
  },
  display: "Affichage",
  theme: "Thème",
  themes: { light: "Clair", dark: "Sombre" },
  security: "Sécurité",
  code: "Se connecter avec un code",
  codeText: "Demander un code de votre téléphone en plus du mot de passe.",
  restart: "Recommencer la démo",
  restartTitle: "Tout recommencer ?",
  restartText: "Vos paiements, factures, messages et réglages de la démo seront effacés.",
  restartConfirm: "Recommencer",
  restarted: "Le compte est revenu à son état de départ",
} satisfies Messages["settings"];
