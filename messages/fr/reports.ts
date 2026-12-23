import type { Messages } from "..";

export const reports = {
  period: "Période",
  periods: { "30": "30 jours", "90": "3 mois", "180": "6 mois" },
  download: "Télécharger le rapport",
  file: "tokena-rapport-{{days}}-jours.csv",
  from: "À partir du",
  income: "Revenus",
  spending: "Dépenses",
  incomeInDollars: "Revenus en USD",
  spendingInDollars: "Dépenses en USD",
  category: "Catégorie",
  kept: "Part des revenus gardée",
  balance: "Solde",
  balanceOver: "Solde sur {{period}}",
  flow: "Revenus et dépenses",
  byCategory: "Dépenses par catégorie",
  nothing: "Aucune dépense.",
  bar: "À partir du {{date}} : revenus {{income}}, dépenses {{spending}}",
  parts: { balance: "Solde", flow: "Revenus et dépenses", categories: "Catégories" },
} satisfies Messages["reports"];
