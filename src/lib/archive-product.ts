// Featured release. Gumroad owns availability, prices and checkout; no secrets or cached prices here.
const imageRoot = "/identity-v3/projects/";
export const archiveProduct = {
  id: "alvindie-archive",
  name: "Alvindie Archive",
  version: "1.0.0",
  storeUrl: "https://alvindiedevelop.gumroad.com/",
  productUrl: "https://alvindiedevelop.gumroad.com/l/wfeamd",
  demoUrl: "https://alvindie-archive.netlify.app/",
  images: {
    office: imageRoot + "archive-office.webp",
    monitor: imageRoot + "archive-monitor.webp",
    flat: imageRoot + "archive-flat.webp",
    mobile: imageRoot + "archive-mobile.webp",
  },
  tags: ["Next.js", "React", "TypeScript", "Three.js"],
} as const;
