export const billing = {
  rhythm: "Payment rhythm",
  rhythms: { month: "Monthly", year: "Yearly, 2 months free" },
  method: "Payment method",
  cardUsed: "Card used for the plan",
  cardEnding: "{card}, ending in {number}",
  change: "Change to {plan}",
  confirm: "Confirm",
  frozen: "Payment refused. Your {card} is frozen.",
  changed: "You are now on the {plan} plan",
  willPay: "{amount} will be paid now with your {card}. The invoice will be in your invoices.",
  free: "Nothing to pay. You keep your data.",
  yours: "Your plan",
  current: "Current plan",
  choose: "Choose {plan}",
  perMonth: "for a month",
  perYear: "for a year",
  plans: {
    free: { text: "To follow the market.", features: ["Live prices", "Favorites", "1 card"] },
    plus: {
      text: "To manage your money.",
      features: ["Everything in Free", "2 cards", "Reports", "Invoices"],
    },
    pro: {
      text: "To work as a team.",
      features: ["Everything in Plus", "Unlimited cards", "5 members", "Answer within an hour"],
    },
  },
};
