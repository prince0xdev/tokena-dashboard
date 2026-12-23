import {
  ChainController,
  ConnectionController,
  ConnectorController,
  StorageUtil,
} from "@reown/appkit-controllers";
import { REOWN } from "./popup";

/** What comes after the email: a code, a link to open first on a new device, or nothing more. */
export type Next = "code" | "device" | "done";

function reown() {
  const connector = ConnectorController.getAuthConnector();
  if (!connector) throw new Error("Email and Google are not available");
  return connector;
}

/** Opens the account. With Reown Authentication on, this also signs and saves the session. */
async function enter(socialUri?: string) {
  const { id, type, provider, chain } = reown();
  try {
    await ConnectionController.connectExternal({ id, type, provider, socialUri }, chain);
  } catch (error) {
    await provider.disconnect().catch(() => {});
    throw error;
  }
}

export async function sendCode(email: string): Promise<Next> {
  const { action } = await reown().provider.connectEmail({ email });
  if (action === "VERIFY_DEVICE") return "device";
  if (action === "VERIFY_OTP") return "code";
  await enter();
  return "done";
}

/** Ends when the link sent to a new device is opened. Reown then sends the code. */
export const waitForDevice = () => reown().provider.connectDevice();

export const checkCode = (otp: string) => reown().provider.connectOtp({ otp });

export const enterWithCode = () => enter();

/** The window can look closed while Google shows its own page, so an answer still counts after that. */
export async function enterWithGoogle(popup: Window, signal: AbortSignal, setBusy: (busy: boolean) => void) {
  const { uri } = await reown().provider.getSocialRedirectUri({ provider: "google" });
  const answer = new Promise<string>((resolve) => {
    const read = ({ origin, data }: MessageEvent) => {
      if (origin === REOWN && data?.resultUri) resolve(data.resultUri);
    };
    window.addEventListener("message", read, { signal });
  });
  const timer = setInterval(() => popup.closed && setBusy(false), 500);
  signal.addEventListener("abort", () => clearInterval(timer));
  popup.location.href = uri;
  const resultUri = await answer;
  clearInterval(timer);
  setBusy(true);
  popup.close();
  if (resultUri.includes("error=")) throw new Error("Google refused the sign in");
  ChainController.setAccountProp("socialProvider", "google", ChainController.state.activeChain);
  await enter(resultUri);
  StorageUtil.setConnectedSocialProvider("google");
}

/** The proof of the sign in for the API, with the name and the email to show. Null before the signature. */
export function identity() {
  const address = ChainController.getActiveCaipAddress()?.split(":")[2];
  const token = localStorage.getItem("@appkit/siwx-auth-token");
  if (!address || !token) return null;
  // The token of the last person can still be there while someone else signs in.
  const signed = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))) as Signed;
  if (signed.address?.toLowerCase() !== address.toLowerCase()) return null;
  // With an email or Google, the session is ready before the way of signing in is written down.
  const way = ConnectorController.getAuthConnector();
  if (!way || (ConnectorController.getConnectorId("eip155") ?? way.id) !== way.id)
    return { address, token, email: "", name: "" };
  return { address, token, email: way.provider.getEmail() ?? "", name: way.provider.getUsername() ?? "" };
}
interface Signed {
  address?: string;
}
