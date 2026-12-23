"use client";

import { RouterController } from "@reown/appkit-controllers";
import { createAppKit } from "@reown/appkit/react";
import { sepolia } from "@reown/appkit/networks";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { authentication } from "./authentication";
import { PROJECT_ID } from "./reown-project";

/** The wallet window. Sepolia is a test network: its coins are free and worth nothing. */
export const wallet = createAppKit({
  adapters: [new EthersAdapter()],
  networks: [sepolia],
  defaultNetwork: sepolia,
  projectId: PROJECT_ID,
  siwx: authentication,
  metadata: {
    name: "Tokena",
    description: "A financial dashboard with live crypto prices.",
    url: window.location.origin,
    icons: [`${window.location.origin}/favicon.ico`],
  },
  features: {
    reownAuthentication: true,
    email: true,
    socials: ["google", "github"],
    analytics: false,
    swaps: false,
    onramp: false,
  },
  themeVariables: {
    "--apkt-accent": "#006eff",
    "--apkt-font-family": "var(--font-mona), sans-serif",
    "--apkt-border-radius-master": "2px",
    "--apkt-z-index": 100,
  },
});

const DISCONNECT_VIEWS = ["Account", "AccountSettings", "ProfileWallets", "UnsupportedChain"];
const LONGEST_DISCONNECTION = 15_000;
const press = { view: "", at: 0 };
window.addEventListener(
  "click",
  () => Object.assign(press, { view: RouterController.state.view, at: Date.now() }),
  true,
);

/** True when a disconnection comes from a press in the window, on a screen that has a Disconnect button. */
export const isDisconnectButton = () =>
  DISCONNECT_VIEWS.includes(press.view) && Date.now() - press.at < LONGEST_DISCONNECTION;

/** Right after a page opens, the last connection is still coming back. The window would ask to connect again. */
export async function whenBack() {
  const isComing = () => wallet.getAccount("eip155")?.status === "connecting";
  for (let tries = 0; isComing() && tries < 60; tries++)
    await new Promise((resolve) => setTimeout(resolve, 100));
}
