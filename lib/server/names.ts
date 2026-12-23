import "server-only";

/** "ada.lovelace@mail.com" becomes "Ada Lovelace" when the sign in gives no name. */
export function nameOf(name: string, email: string, address: string) {
  if (name && name !== email) return name;
  const words = email
    .split("@")[0]
    .split(/[^\p{L}]+/u)
    .filter(Boolean);
  return (
    words.map((word) => word[0].toUpperCase() + word.slice(1)).join(" ") ||
    `${address.slice(0, 6)}…${address.slice(-4)}`
  );
}
