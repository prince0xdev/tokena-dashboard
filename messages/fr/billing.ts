import type { Messages } from "..";

export const billing = {
  rhythm: "Rythme de paiement",
  rhythms: { month: "Par mois", year: "Par an, 2 mois offerts" },
  mine: "Votre formule {{plan}}",
  until: "Payée jusqu'au {{date}}",
  after: {
    renews: "Elle se renouvelle ensuite toute seule avec votre solde Tokena.",
    byHand: "Vous payez chaque période par mobile money. Sans paiement, vous passez à la formule Gratuit.",
    stops: "Elle est arrêtée. Vous passerez à la formule Gratuit, et plus rien ne sera payé.",
  },
  noPlan: "Vous avez la formule Gratuit. Choisissez-en une autre ci-dessous quand vous voulez.",
  extend: "Prolonger",
  stop: "Arrêter la formule",
  stopTitle: "Arrêter votre formule ?",
  stopText:
    "Vous gardez {{plan}} jusqu'au {{date}}, puis vous passez à la formule Gratuit. Vous gardez vos données.",
  next: "Prend la suite",
  pay: "Payer la formule {{plan}}",
  oneMonth: "Un mois",
  oneYear: "Un an",
  how: "Comment voulez-vous payer ?",
  ways: {
    balance: "Solde Tokena",
    balanceText: "Vous avez {{balance}}.",
    balanceLow: "{{balance}}, ce n'est pas assez.",
    fedapay: "Mobile money",
    fedapayText: "{{francs}} francs CFA sur la page de FedaPay.",
  },
  renewing:
    "Payée tout de suite, puis renouvelée toute seule à la fin. Vous pouvez arrêter quand vous voulez.",
  payNow: "Payer {{price}}",
  changed: "Votre formule {{plan}} est payée",
  paid: {
    title: "Votre formule {{plan}} est payée",
    text: "Vous l'avez jusqu'au {{date}}. La facture est dans vos factures.",
  },
  refused: { title: "Paiement refusé", text: "Votre formule n'a pas changé." },
  see: "Voir ma formule",
  yours: "Votre formule",
  current: "Formule actuelle",
  choose: "Choisir {{plan}}",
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
