"use client";

import { createAppKit } from "@reown/appkit/react";
import { sepolia } from "@reown/appkit/networks";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";

/** Public: it names the project at Reown and is sent by every browser. */
const PROJECT_ID = "7b607c23f8a786bb004d96f6eca6fe52";

/** The wallet window. Sepolia is a test network: its coins are free and worth nothing. */
export const wallet = createAppKit({
  adapters: [new EthersAdapter()],
  networks: [sepolia],
  defaultNetwork: sepolia,
  projectId: PROJECT_ID,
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
