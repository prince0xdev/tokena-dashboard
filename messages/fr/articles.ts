import type { Messages } from "..";

export const articles = {
  stablecoins: {
    title: "Stablecoins : pourquoi leur prix ne bouge pas",
    text: [
      "Un stablecoin suit le prix d'une monnaie, le plus souvent le dollar américain. Pour chaque jeton créé, son émetteur dit garder la même somme en liquidités ou en dette à court terme.",
      "Le risque est dans cette promesse. Avant d'en utiliser un, cherchez des rapports réguliers sur ses réserves, et vérifiez s'il est facile de le changer à nouveau en argent.",
    ],
  },
  "recovery-phrase": {
    title: "Votre phrase de récupération, c'est votre wallet",
    text: [
      "Les 12 ou 24 mots d'un wallet permettent de l'ouvrir sur n'importe quel appareil. La personne qui les lit possède ce qu'il contient, et nul ne peut annuler cela.",
      "Écrivez-les sur papier, gardez deux copies à des endroits différents, et ne les saisissez jamais sur un site ni dans un message à une équipe d'assistance.",
    ],
  },
  "market-cap": {
    title: "La capitalisation en dit plus que le prix",
    text: [
      "Une crypto à 0,10 dollar n'est pas moins chère que le Bitcoin. Ce qui compte, c'est le prix multiplié par le nombre de jetons.",
      "Deux cryptos de même capitalisation ont le même poids, quel que soit leur prix. C'est pour cela que le tableau de bord les classe ainsi.",
    ],
  },
  "proof-of-stake": {
    title: "La preuve d'enjeu en mots simples",
    text: [
      "Certains réseaux choisissent qui ajoute le prochain bloc parmi les personnes qui bloquent leurs jetons. Si elles trichent, elles perdent une partie de ce qu'elles ont bloqué.",
      "Cela consomme bien moins d'électricité que le minage. En contrepartie, les personnes qui possèdent plus de jetons pèsent plus lourd dans le réseau.",
    ],
  },
  fees: {
    title: "Pourquoi les frais de réseau montent et descendent",
    text: [
      "Chaque bloc a une place limitée. Quand beaucoup de gens envoient de l'argent en même temps, ceux qui paient plus passent en premier.",
      "Si votre transfert peut attendre, faites-le quand le réseau est calme. Les frais sont souvent plus bas la nuit et le week-end.",
    ],
  },
  "fake-support": {
    title: "Reconnaître un faux message d'assistance",
    text: [
      "Les escrocs répondent aux questions publiques en quelques minutes et proposent de continuer en privé. Ils demandent ensuite un code, un mot de passe ou un petit paiement.",
      "Une vraie équipe ne demande jamais votre mot de passe. Fermez le message, et ouvrez le site officiel en tapant vous-même son adresse.",
    ],
  },
  volatility: {
    title: "Vivre avec de fortes variations de prix",
    text: [
      "Une variation de 10 % en un jour est courante en crypto. Décider à l'avance de ce que vous ferez aide plus que de surveiller le graphique.",
      "N'utilisez que l'argent dont vous pouvez vous passer pendant des années, et étalez vos achats dans le temps au lieu de tout acheter d'un coup.",
    ],
  },
  "layer-two": {
    title: "Ce que change une seconde couche",
    text: [
      "Une seconde couche regroupe de nombreux paiements et n'écrit que le résultat sur le réseau principal. Chaque paiement coûte alors bien moins cher.",
      "Sur certaines, ramener l'argent vers le réseau principal peut prendre plusieurs jours. Vérifiez-le avant d'en avoir besoin.",
    ],
  },
  halving: {
    title: "Le halving du Bitcoin, expliqué",
    text: [
      "Tous les quatre ans environ, le nombre de nouveaux bitcoins donnés aux mineurs est divisé par deux. Cela continuera jusqu'à ce qu'il existe 21 millions de bitcoins.",
      "Les nouveaux jetons deviennent plus rares, mais rien ne promet un prix plus élevé. Beaucoup d'autres choses font bouger le marché.",
    ],
  },
  "cold-wallet": {
    title: "Chaud ou froid : où garder vos cryptos",
    text: [
      "Un wallet chaud est relié à Internet et convient aux petits paiements. Un wallet froid reste hors ligne et convient à l'épargne.",
      "Beaucoup de gens utilisent les deux, comme un porte-monnaie et un coffre-fort.",
    ],
  },
  "smart-contracts": {
    title: "Un smart contract est un distributeur automatique",
    text: [
      "C'est un programme qui garde de l'argent et suit ses règles tout seul. Mettez la bonne somme, et il donne ce qui était convenu.",
      "Il suit aussi ses erreurs. Préférez les programmes vérifiés par d'autres et utilisés depuis longtemps.",
    ],
  },
  dca: {
    title: "Acheter la même somme chaque mois",
    text: [
      "Acheter pour une somme fixe à une date fixe évite de devoir choisir le bon moment, ce que presque personne ne sait faire.",
      "Vous achetez plus de jetons quand le prix est bas et moins quand il est haut, sans y penser.",
    ],
  },
} satisfies Messages["articles"];
