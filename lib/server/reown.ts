import "server-only";
import { Refusal, refuseIf } from "@/lib/account/check";
import { PROJECT_ID } from "@/lib/reown-project";

interface Person {
  address?: string;
  email?: string;
  domain?: string;
  projectIdKey?: string;
}

/**
 * Asks Reown who a sign in belongs to. The browser gives the token, but only the answer of Reown counts.
 * A token made for another site or another project is refused.
 */
export async function personOf(token: string, host: string) {
  const query = new URLSearchParams({ projectId: PROJECT_ID, st: "appkit", sv: "react-ethers-2.0.0" });
  const response = await fetch(`https://api.web3modal.org/auth/v1/me?${query}`, {
    headers: { authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!response || response.status >= 500) throw new Refusal("reownSilent", 502);
  const person = response.ok ? ((await response.json().catch(() => null)) as Person | null) : null;
  if (!person?.address) throw new Refusal("reownRefused", 401);
  refuseIf(person.domain !== host || person.projectIdKey !== PROJECT_ID, "reownRefused", 401);
  return { address: person.address, email: person.email };
}
