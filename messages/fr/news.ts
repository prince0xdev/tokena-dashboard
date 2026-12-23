import type { Messages } from "..";

export const news = {
  title: "Dernières actualités crypto",
  topic: "Sujet",
  topics: { basics: "Bases", security: "Sécurité", markets: "Marchés", technology: "Technologie" },
  all: "Tout",
  saved: "Enregistrés",
  search: "Rechercher un article",
  noSaved: "Vous n'avez encore enregistré aucun article.",
  noArticle: "Aucun article ne correspond.",
  more: "Voir plus",
  read: "Lire",
  readArticle: "Lire {{title}}",
  like: "Aimer {{title}}",
  save: "Enregistrer {{title}}",
} satisfies Messages["news"];
