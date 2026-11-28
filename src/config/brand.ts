// Vite resolves the approved artwork at build time when it is present.
const assets = import.meta.glob<string>("/src/assets/logonew.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

export const brandLogo = assets["/src/assets/logonew.jpg"];
