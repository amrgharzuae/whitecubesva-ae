/** @type {import('next').NextConfig} */
const nextConfig = {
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
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/en/services/bank-mortgage-valuations",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/ar/services/bank-mortgage-valuations",
        destination: "/ar/services",
        permanent: true,
      },
      {
        source: "/plant-machinery-valuation",
        destination: "/en/services/plant-machinery-valuation",
        permanent: true,
      },
      {
        source: "/business-valuation",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/en/services/business-intangible-asset-valuation",
        destination: "/en/services",
        permanent: true,
      },
      {
        source: "/ar/services/business-intangible-asset-valuation",
        destination: "/ar/services",
        permanent: true,
      },
      {
        source: "/rera-dld-advisory",
        destination: "/en/services/dld-adrec-advisory",
        permanent: true,
      },
      {
        source: "/en/services/rera-dld-advisory",
        destination: "/en/services/dld-adrec-advisory",
        permanent: true,
      },
      {
        source: "/ar/services/rera-dld-advisory",
        destination: "/ar/services/dld-adrec-advisory",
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
