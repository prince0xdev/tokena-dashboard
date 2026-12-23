import type { Messages } from "..";

export const help = {
  title: "Questions fréquentes",
  search: "Rechercher dans l'aide",
  empty: "Aucune réponse trouvée. Écrivez-nous plutôt.",
  write: "Écrivez-nous",
  subject: "Sujet",
  message: "Message",
  send: "Envoyer",
  sent: "Votre message est envoyé",
  answeredToast: "L'équipe d'assistance a répondu",
  reply:
    "Merci pour votre message. Ceci est une simulation, la réponse est donc automatique. Votre demande est close.",
  yours: "Vos messages",
  statusSent: "Envoyé",
  statusAnswered: "Répondu",
  questions: [
    {
      question: "Comment ajouter de l'argent ?",
      answer:
        "Sur le tableau de bord, appuyez sur Déposer et saisissez un montant. Vous payez ensuite sur la page de test de FedaPay, et l'argent s'ajoute à votre solde.",
    },
    {
      question: "Pourquoi ma carte a-t-elle été refusée ?",
      answer:
        "La carte est peut-être bloquée, au-dessus de son plafond ou fermée aux paiements en ligne. Les trois se changent sur la page Carte.",
    },
    {
      question: "Comment bloquer une carte ?",
      answer:
        "Ouvrez la page Carte et activez Bloquer la carte. Désactivez cette option pour payer à nouveau.",
    },
    {
      question: "Puis-je changer la devise ou la langue ?",
      answer:
        "Oui, en haut à droite de chaque page ou dans les paramètres. Les montants sont convertis au taux du jour.",
    },
    {
      question: "Où trouver une facture ?",
      answer: "Sur la page Factures. Appuyez sur une facture pour la voir, la payer ou la télécharger.",
    },
    {
      question: "Comment changer de formule ?",
      answer:
        "Sur la page Abonnement, choisissez une formule et confirmez. La facture s'ajoute à vos factures.",
    },
    {
      question: "Comment arrêter certaines notifications ?",
      answer: "Dans les paramètres, désactivez les types d'alertes que vous ne voulez pas.",
    },
    {
      question: "Les prix sont-ils réels ?",
      answer:
        "Les prix des cryptos sont en direct et viennent de CoinGecko. Le solde, les cartes et les paiements sont une simulation.",
    },
  ],
} satisfies Messages["help"];
