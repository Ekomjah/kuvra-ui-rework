/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Ticket C: the HR page linked to /compare/bamboohr-lite (404).
      // Canonical slug is /compare/bamboohr — redirect the stale one.
      {
        source: "/compare/bamboohr-lite",
        destination: "/compare/bamboohr",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
