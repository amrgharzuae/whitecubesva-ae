/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.1.129", "localhost", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 85, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.whitecubesva.ae",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Legacy whitecubesva.ae WordPress slug 301 redirect mappings (pre-DNS cutover)
      {
        source: "/about-us",
        destination: "/en/about",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/our-services",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/valuation-services",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/real-estate-valuation",
        destination: "/en/services/residential-commercial-real-estate-valuation",
        permanent: true,
      },
      {
        source: "/bank-valuation",
        destination: "/en/services/bank-mortgage-valuations",
        permanent: true,
      },
      {
        source: "/plant-machinery-valuation",
        destination: "/en/services/plant-machinery-valuation",
        permanent: true,
      },
      {
        source: "/business-valuation",
        destination: "/en/services/business-intangible-asset-valuation",
        permanent: true,
      },
      {
        source: "/rera-dld-advisory",
        destination: "/en/services/rera-dld-advisory",
        permanent: true,
      },
      {
        source: "/ar/about-us",
        destination: "/ar/about",
        permanent: true,
      },
      {
        source: "/ar/contact-us",
        destination: "/ar/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
