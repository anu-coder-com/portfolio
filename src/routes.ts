const offline = location.protocol === "file:";
export const walletPath = offline ? "#wallet" : "/wallet";
export const homePath = offline ? "" : "/";
export const isWallet = offline
  ? location.hash === walletPath
  : /^\/wallet\/?$/.test(location.pathname);

// The standalone HTML file has no server to handle paths.
if (offline) {
  addEventListener("hashchange", () => {
    if ((location.hash === walletPath) !== isWallet) location.reload();
  });
}
