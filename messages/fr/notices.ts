import type { Messages } from "..";

export const notices = {
  bitcoinMoves: { title: "Le Bitcoin bouge", text: "Son prix a vite changé pendant la dernière heure." },
  lunchPaid: {
    title: "Paiement par carte",
    text: "Le déjeuner d'équipe a été payé avec votre carte principale.",
  },
  newSignIn: { title: "Nouvelle connexion", text: "Votre compte a été ouvert depuis Chrome à Cotonou." },
  atlasPaid: { title: "Argent reçu", text: "Atlas Studio a payé sa facture." },
  newArticle: { title: "Nouvel article", text: "Stablecoins : pourquoi leur prix ne bouge pas." },
  rentPaid: { title: "Loyer payé", text: "Le loyer de votre bureau a été envoyé." },
  invoiceDue: {
    title: "Facture bientôt due",
    text: "Bright Hosting attend un paiement cette semaine.",
  },
  ethereumAlert: {
    title: "Ethereum a dépassé votre alerte",
    text: "Ouvrez la crypto pour voir son graphique.",
  },
  passwordChanged: {
    title: "Mot de passe modifié",
    text: "Si ce n'était pas vous, contactez le centre d'aide.",
  },

  cardPayment: { title: "Paiement par carte", text: "{{amount}} payés. {{shop}}." },
  refused: { title: "Paiement refusé", text: "{{shop}}. {{reason}}" },
  deposited: { title: "Dépôt reçu", text: "{{amount}} ajoutés à votre solde." },
  withdrawn: { title: "Retrait envoyé", text: "{{amount}} vous ont été envoyés." },
  invoicePaid: { title: "Facture payée", text: "La facture {{number}} de {{client}} est payée." },
  clientPaid: { title: "Argent reçu", text: "{{client}} a payé la facture {{number}}." },
  planChanged: { title: "Formule modifiée", text: "Vous avez maintenant la formule {{plan}}." },
  planExtended: { title: "Formule prolongée", text: "Votre formule {{plan}} est payée plus longtemps." },
  planStopped: { title: "Formule arrêtée", text: "Vous gardez {{plan}} jusqu'à la fin de la période payée." },
  planEnded: {
    title: "Formule terminée",
    text: "Votre formule {{plan}} est finie. Vous avez maintenant la formule Gratuit.",
  },
  answered: { title: "Réponse de l'assistance", text: "À propos de « {{subject}} »." },
} satisfies Messages["notices"];
