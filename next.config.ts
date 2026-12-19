import type { NextConfig } from "next";

// llms.txt, llms-full.txt and /md/docs read the page and component sources at request time.
const docsSources = [
  "./src/app/(docs)/**/page.tsx",
  "./src/components/docs/**/*",
  "./src/components/ui/**/*",
  "./src/lib/utils.ts",
]

const BLOCKS_URL =
  process.env.NEXT_PUBLIC_BLOCKS_URL?.trim() || "https://blocks.planarui.dev"

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  outputFileTracingIncludes: {
    "/llms.txt": docsSources,
    "/llms-full.txt": docsSources,
    "/md/**": docsSources,
  },
  async redirects() {
    return [
      {
        source: "/examples",
        destination: "/docs",
        permanent: false,
      },
      {
        source: "/exemples",
        destination: "/docs",
        permanent: false,
      },
      {
        source: "/docs/examples",
        destination: "/docs",
        permanent: false,
      },
      {
        source: "/docs/themes",
        destination: "/docs/styles",
        permanent: false,
      },
      {
        source: "/themes",
        destination: "/docs/styles",
        permanent: false,
      },
      // Blocks moved to their own site.
      {
        source: "/pro",
        destination: BLOCKS_URL,
        permanent: false,
      },
      {
        source: "/blocks",
        destination: BLOCKS_URL,
        permanent: false,
      },
      {
        source: "/blocks/:path*",
        destination: `${BLOCKS_URL}/:path*`,
        permanent: false,
      },
    ]
  },
};

export default nextConfig;
