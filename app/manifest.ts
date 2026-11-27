import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kura | Personal Media Storehouse",
    short_name: "Kura",
    description: "Japandi Minimalist Personal Media Storehouse",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F3F0",
    theme_color: "#F4F3F0",
    icons: [
      {
        src: "/favicon.ico?v=2",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/icon.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-192.png?v=2",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png?v=2",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
