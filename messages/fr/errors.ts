import type { Messages } from "..";

export const errors = {
  input: "Des informations manquent ou ne sont pas valides. Vérifiez-les et réessayez.",
  amount: "Ce montant n'est pas possible.",
  email: "Cette adresse e-mail n'est pas valide.",
  phone: "Écrivez le numéro avec l'indicatif du pays, par exemple +229.",
  photo: "Cette photo ne peut pas être utilisée. Choisissez une image JPEG, PNG ou WebP.",
  missing: "Cet élément n'existe plus. Rechargez la page.",
  lowBalance: "Votre solde est insuffisant.",
  cardFrozen: "La carte est bloquée. Débloquez-la sur la page Carte, puis réessayez.",
  alreadyPaid: "Cette facture est déjà payée.",
  tooMany: "Cette liste est pleine. Retirez d'abord un élément.",
  signedOut: "Votre session est terminée. Reconnectez-vous pour continuer.",
  notSaved: "Ce changement n'a pas pu être enregistré. Réessayez.",
  network: "Le site ne répond pas. Vérifiez votre connexion et réessayez.",
  setup: "Les comptes ne sont pas encore activés sur ce site.",
  database: "Votre compte est injoignable pour le moment. Réessayez dans un instant.",
  depositSetup: "Les dépôts de test ne sont pas configurés sur ce site.",
  depositSilent: "FedaPay ne répond pas. Réessayez dans un instant.",
  reownRefused: "Reown n'a pas confirmé cette connexion. Réessayez.",
  reownSilent: "Reown ne répond pas. Réessayez dans un instant.",
} satisfies Messages["errors"];
