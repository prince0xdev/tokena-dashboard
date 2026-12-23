import type { Demo } from "./types";

/** What Google, GitHub or an email sign in tells about a person. Only the email is certain. */
export interface Person {
  email: string;
  username?: string | null;
}

/** "ada.lovelace@mail.com" becomes "Ada Lovelace" when the sign in gives no name. */
export function nameOf({ email, username }: Person) {
  if (username?.trim() && username !== email) return username.trim();
  const words = email
    .split("@")[0]
    .split(/[^\p{L}]+/u)
    .filter(Boolean);
  return words.map((word) => word[0].toUpperCase() + word.slice(1)).join(" ") || email;
}

/** Connects a wallet. After a sign in, the account takes the name and the email of the person. */
export function connectWallet(demo: Demo, address: string, person?: Person): Demo {
  const { wallet } = demo;
  if (wallet?.address === address && (!person || person.email === wallet.email)) return demo;
  if (person && person.email === wallet?.email) return { ...demo, wallet: { ...wallet, address } };
  const guest = wallet?.guest ?? demo.profile;
  if (!person) return { ...demo, profile: guest, wallet: { address } };
  const profile = { name: nameOf(person), email: person.email, phone: guest.phone, team: guest.team };
  return { ...demo, profile, wallet: { address, email: person.email, guest } };
}

export const disconnectWallet = (demo: Demo): Demo =>
  demo.wallet ? { ...demo, profile: demo.wallet.guest ?? demo.profile, wallet: null } : demo;
