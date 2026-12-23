/** The site of Reown that keeps the accounts. */
export const REOWN = "https://secure.walletconnect.org";

/** Must run right after a click, or the browser blocks the window. */
export const openPopup = () =>
  window.open(`${REOWN}/loading`, "popupWindow", "width=600,height=800,scrollbars=yes");
