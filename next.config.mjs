/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // The Projects page was renamed to Portfolio; keep old links working.
  async redirects() {
    return [{ source: "/projects", destination: "/portfolio", permanent: true }];
  },
};

export default nextConfig;
