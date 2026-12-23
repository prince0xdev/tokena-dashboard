import { ChainController, ConnectorController } from "@reown/appkit-controllers";

const pause = () => new Promise((resolve) => setTimeout(resolve, 100));
const isIn = () => Boolean(ChainController.getActiveCaipAddress());

/**
 * Signs out. Right after a page opens, the last session is still coming back: it is closed once it is
 * there, and closed again if it returns within the next second and a half.
 */
export async function leave(disconnect: () => Promise<void>) {
  const provider = ConnectorController.getAuthConnector()?.provider;
  const isConnected = await provider?.isConnected().then(
    (answer) => answer.isConnected,
    () => false,
  );
  for (let tries = 0; isConnected && !isIn() && tries < 100; tries++) await pause();
  await disconnect();
  for (let quiet = 0, tries = 0; quiet < 15 && tries < 100; quiet++, tries++) {
    await pause();
    if (!isIn()) continue;
    await disconnect();
    quiet = 0;
  }
}
