/** The countries where FedaPay knows the phone numbers, by the start of the number. */
const COUNTRIES: Record<string, string> = {
  "221": "SN",
  "223": "ML",
  "224": "GN",
  "225": "CI",
  "226": "BF",
  "227": "NE",
  "228": "TG",
  "229": "BJ",
};

/** "00229 01 66-00" becomes "+22901660000". Null when it is not a full international number. */
export function asPhone(typed: string) {
  const phone = typed.replace(/[\s().-]/g, "").replace(/^00/, "+");
  return /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
}

/** A number and its country, as FedaPay asks for them. Null for the other countries. */
export function localPhone(typed: string) {
  const phone = asPhone(typed);
  const country = phone && COUNTRIES[phone.slice(1, 4)];
  return country ? { number: phone.slice(4), country } : null;
}
