/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // The Projects page was renamed to Portfolio; keep old links working.
  async redirects() {
    return [
      { source: "/projects", destination: "/portfolio", permanent: true },
      // The old Vercel address forwards to the custom domain. Matches this exact host only,
      // so preview deployments on other hostnames keep working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "trevolk-website.vercel.app" }],
        destination: "https://trevolk.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
