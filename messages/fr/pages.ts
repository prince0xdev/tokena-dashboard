import type { Messages } from "..";

export const pages = {
  home: {
    title: "Tokena | Application financière",
    text: "Un tableau de bord financier avec le prix des cryptos en direct, les tendances et le détail de chaque crypto.",
  },
  dashboard: { title: "Tableau de bord", text: "Votre solde, les cryptos en tendance et le marché." },
  news: { title: "Actualités", text: "De courts guides pour comprendre la crypto." },
  activities: { title: "Activités", text: "Tous les paiements, virements et échanges du compte." },
  card: { title: "Carte", text: "Les cartes de paiement, leurs plafonds et leur sécurité." },
  reports: { title: "Rapports", text: "Le solde, les revenus et les dépenses au fil du temps." },
  notifications: { title: "Notifications", text: "Ce qui s'est passé sur le compte." },
  billing: { title: "Abonnement", text: "La formule choisie et son paiement." },
  invoices: { title: "Factures", text: "Les factures à payer et celles envoyées aux clients." },
  help: { title: "Centre d'aide", text: "Des réponses, et un contact avec l'équipe d'assistance." },
  settings: { title: "Paramètres", text: "Le profil, les alertes et les préférences." },
  deposit: { title: "Dépôt", text: "Le résultat d'un dépôt." },
  signIn: { title: "Connexion", text: "Ouvrez votre compte Tokena." },
  signUp: { title: "Créer un compte", text: "Créez un compte Tokena en une minute." },
  welcome: { title: "Bienvenue", text: "Quatre petites questions pour préparer votre compte." },
} satisfies Messages["pages"];
