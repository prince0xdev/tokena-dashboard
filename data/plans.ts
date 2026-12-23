export interface Plan {
  id: string;
  name: string;
  /** US dollars for one month. */
  price: number;
  text: string;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    text: "To follow the market.",
    features: ["Live prices", "Favorites", "1 card"],
  },
  {
    id: "plus",
    name: "Plus",
    price: 12,
    text: "To manage your money.",
    features: ["Everything in Free", "2 cards", "Reports", "Invoices"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 39,
    text: "To work as a team.",
    features: ["Everything in Plus", "Unlimited cards", "5 members", "Answer within an hour"],
  },
];

/** Paying for a year costs ten months. */
export const priceOf = ({ price }: Plan, yearly: boolean) => (yearly ? price * 10 : price);
