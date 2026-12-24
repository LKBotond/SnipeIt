export function createShadowRoot(rootId: string) {
  document.querySelector(rootId)?.remove();

  const host = document.createElement(rootId);
  const target = document.body || document.documentElement;
  target?.appendChild(host);

  return host.attachShadow({ mode: "open" });
}
