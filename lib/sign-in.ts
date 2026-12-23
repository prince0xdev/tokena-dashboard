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

const pause = () => new Promise((resolve) => setTimeout(resolve, 100));
const isIn = () => Boolean(ChainController.getActiveCaipAddress());

/**
 * Signs out. Right after a page opens, the last session is still coming back: it is closed once it is
 * there, and closed again if it returns within the next second and a half.
 */
export async function leave(disconnect: () => Promise<void>) {
  const { isConnected } = await reown()
    .provider.isConnected()
    .catch(() => ({ isConnected: false }));
  for (let tries = 0; isConnected && !isIn() && tries < 100; tries++) await pause();
  await disconnect();
  for (let quiet = 0, tries = 0; quiet < 15 && tries < 100; quiet++, tries++) {
    await pause();
    if (!isIn()) continue;
    await disconnect();
    quiet = 0;
  }
}
