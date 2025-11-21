/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "truetiesdating.com",
        port: "",
        pathname: "/assets/**",
      },
    ],
    domains: ['localhost'],
  },
  reactCompiler: true,
};

export default nextConfig;
