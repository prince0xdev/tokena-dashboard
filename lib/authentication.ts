import type { SIWXMessage, SIWXSession } from "@reown/appkit-controllers";
import { ReownAuthentication } from "@reown/appkit-controllers/features";

/** Reown writes this in place of the address, which is only known once the email or Google is checked. */
const UNKNOWN = "<<AccountAddress>>";
const LONGEST_WAIT = 10_000;

/**
 * Asks for a signature after each connection, and tells when Reown has accepted it. With an email or Google
 * the signature is made alone, but the address is announced just before: without waiting here, the window
 * would ask for a second signature.
 */
class Authentication extends ReownAuthentication {
  private signing: Promise<void> | null = null;
  private signed = () => {};

  async createMessage(input: SIWXMessage.Input) {
    if (input.accountAddress === UNKNOWN) {
      this.signing = new Promise((resolve) => {
        this.signed = resolve;
        setTimeout(resolve, LONGEST_WAIT);
      });
    }
    return super.createMessage(input);
  }

  async addSession(session: SIWXSession) {
    try {
      await super.addSession(session);
    } finally {
      this.signed();
    }
  }

  async getSessions(...where: Parameters<ReownAuthentication["getSessions"]>) {
    await this.signing;
    return super.getSessions(...where);
  }
}

export const authentication = new Authentication();
