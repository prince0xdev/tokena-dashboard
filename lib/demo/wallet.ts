import type { Demo } from "./types";

/** What Google, GitHub or an email sign in tells about a person. Only the email is certain. */
export interface Person {
  email: string;
  username?: string | null;
  /** The name typed when the account was created. */
  typed?: string;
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
  const known = demo.last?.email === person.email ? demo.last.name : undefined;
  const profile = {
    name: person.typed || known || nameOf(person),
    email: person.email,
    phone: guest.phone,
    team: guest.team,
  };
  return { ...demo, profile, wallet: { address, email: person.email, guest } };
}

/** The example account comes back. The name is kept for the next sign in with the same email. */
export function disconnectWallet(demo: Demo): Demo {
  const { wallet, profile } = demo;
  if (!wallet) return demo;
  const last = wallet.email ? { email: wallet.email, name: profile.name } : demo.last;
  return { ...demo, last, profile: wallet.guest ?? profile, wallet: null };
}
