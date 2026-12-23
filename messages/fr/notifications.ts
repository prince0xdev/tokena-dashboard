import type { Messages } from "..";

export const notifications = {
  label: "Notifications",
  filters: {
    all: "Toutes",
    unread: "Non lues",
    payments: "Paiements",
    prices: "Prix",
    news: "Actualités",
    security: "Sécurité",
  },
  one: "{count} non lue",
  many: "{count} non lues",
  allRead: "Tout est lu",
  markAll: "Tout marquer comme lu",
  empty: "Rien ici.",
  unread: "non lue",
  mark: "Marquer « {title} » comme lue",
  delete: "Supprimer « {title} »",
} satisfies Messages["notifications"];
