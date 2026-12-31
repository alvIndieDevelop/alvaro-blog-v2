import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

// Create the next-intl plugin with the request config path
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Legacy public URLs redirect before React streams any UI.
  async redirects() {
    const mappings = [
      ["/forge", "/projects"], ["/projects/field-os", "/projects/alvindie-archive"], ["/projects/github-:id(\\d+)", "/projects"], ["/library", "/blog"], ["/library/:slug", "/blog/:slug"],
      ["/workshop", "/lab"], ["/tavern", "/blog"], ["/tavern/tales/:slug", "/blog/:slug"],
      ["/services", "/about"], ["/map", ""], ["/redisenio", ""], ["/os", "/web"], ["/os-3d", ""],
    ];
    return mappings.map(([source, destination]) => ({
      source: "/:locale(en|es)" + source,
      destination: "/:locale" + destination,
      permanent: true,
    }));
  },

  // Enable MDX pages
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "alphaxperience.io",
        port: "",
        pathname: "/**",
      },
    ],
    // Enable modern image formats for better performance
    formats: ["image/avif", "image/webp"],
  },
  // Experimental features for better performance
  experimental: {
    // Enable optimized package imports for smaller bundles
    optimizePackageImports: ["lucide-react", "framer-motion", "date-fns", "react-icons"],
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

// Chain the plugins: next-intl -> MDX -> Next.js config
export default withNextIntl(withMDX(nextConfig));
