/** Deposits, withdrawals and the wallet. */
export const money = {
  deposit: {
    title: "Deposit money",
    opening: "Opening FedaPay",
    submit: "Continue to FedaPay",
    between: "Choose an amount between {{min}} and {{max}}.",
    francs: "You pay {{francs}} CFA francs with mobile money.",
    hint: "Paid with mobile money, in CFA francs.",
    test: "This is a test payment, no real money moves.",
    numbers: "Use the number 0166000001 for a payment that works, any other number for one that is refused.",
    added: "{{amount}} added to your balance.",
    results: {
      checking: { title: "Checking your payment", text: "FedaPay confirms it in a few seconds." },
      paid: { title: "Deposit received", text: "{{amount}} added to your balance." },
      refused: { title: "Payment refused", text: "Your balance has not changed." },
      waiting: { title: "Still waiting", text: "The payment is not finished yet." },
      error: { title: "No answer from FedaPay", text: "Check again in a moment." },
      none: { title: "No deposit to show", text: "Start one from the dashboard." },
    },
    again: "Check again",
    back: "Open the dashboard",
  },
  withdraw: {
    title: "Withdraw money",
    submit: "Withdraw",
    tooMuch: "This is more than your balance.",
    balance: "Your balance: {{balance}}",
    to: "To",
  },
  wallet: {
    connect: "Connect Wallet",
    signedIn: "You are signed in as {{name}}",
    failed: "The wallet window could not open",
  },
};
