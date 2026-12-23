import type { Messages } from "..";

export const money = {
  deposit: {
    title: "Déposer de l'argent",
    opening: "Ouverture de FedaPay",
    submit: "Continuer vers FedaPay",
    between: "Choisissez un montant entre {min} et {max}.",
    francs: "Vous payez {francs} francs CFA par mobile money.",
    hint: "Payé par mobile money, en francs CFA.",
    test: "C'est un paiement de test, aucun argent réel ne circule.",
    numbers:
      "Utilisez le numéro 0166000001 pour un paiement accepté, et tout autre numéro pour un paiement refusé.",
    errors: {
      setup: "Les dépôts de test ne sont pas configurés sur ce site.",
      amount: "Ce montant ne peut pas être déposé.",
      silent: "FedaPay ne répond pas. Réessayez dans un instant.",
      unknown: "Le dépôt n'a pas pu commencer",
    },
    added: "{amount} ajoutés à votre solde.",
    results: {
      checking: {
        title: "Vérification du paiement",
        text: "FedaPay le confirme en quelques secondes.",
      },
      paid: { title: "Dépôt reçu", text: "{amount} ajoutés à votre solde." },
      refused: { title: "Paiement refusé", text: "Votre solde n'a pas changé." },
      waiting: { title: "Toujours en attente", text: "Le paiement n'est pas encore terminé." },
      error: { title: "Pas de réponse de FedaPay", text: "Vérifiez à nouveau dans un instant." },
      none: { title: "Aucun dépôt à afficher", text: "Commencez-en un depuis le tableau de bord." },
    },
    again: "Vérifier à nouveau",
    back: "Ouvrir le tableau de bord",
  },
  withdraw: {
    title: "Retirer de l'argent",
    submit: "Retirer",
    tooMuch: "C'est plus que votre solde.",
    balance: "Votre solde : {balance}",
    to: "Vers",
  },
  wallet: {
    connect: "Connecter un wallet",
    connected: "Votre wallet est connecté",
    signedIn: "Vous êtes connecté au compte de {name}",
    failed: "La fenêtre du wallet n'a pas pu s'ouvrir",
  },
} satisfies Messages["money"];
