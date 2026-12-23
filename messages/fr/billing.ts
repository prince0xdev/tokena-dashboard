import type { Messages } from "..";

export const billing = {
  rhythm: "Rythme de paiement",
  rhythms: { month: "Par mois", year: "Par an, 2 mois offerts" },
  method: "Moyen de paiement",
  cardUsed: "Carte utilisée pour l'abonnement",
  cardEnding: "{card}, se termine par {number}",
  change: "Passer à {plan}",
  confirm: "Confirmer",
  frozen: "Paiement refusé. Votre {card} est bloquée.",
  changed: "Vous avez maintenant la formule {plan}",
  willPay: "{amount} seront payés maintenant avec votre {card}. La facture sera rangée dans vos factures.",
  free: "Rien à payer. Vous gardez vos données.",
  yours: "Votre formule",
  current: "Formule actuelle",
  choose: "Choisir {plan}",
  perMonth: "par mois",
  perYear: "par an",
  plans: {
    free: {
      text: "Pour suivre le marché.",
      features: ["Prix en direct", "Favoris", "1 carte"],
    },
    plus: {
      text: "Pour gérer votre argent.",
      features: ["Tout ce qui est dans Gratuit", "2 cartes", "Rapports", "Factures"],
    },
    pro: {
      text: "Pour travailler en équipe.",
      features: ["Tout ce qui est dans Plus", "Cartes illimitées", "5 membres", "Réponse en une heure"],
    },
  },
} satisfies Messages["billing"];
