// Registers the service worker. Loaded by every page with a relative path,
// so the app works both at a domain root and under a GitHub Pages subpath.
if ("serviceWorker" in navigator) {
  const root = new URL("../", document.currentScript.src);
  addEventListener("load", () => {
    navigator.serviceWorker.register(new URL("sw.js", root), { scope: root.pathname }).catch(() => {});
  });
}
