/** @type {import('next').NextConfig} */
const nextConfig = {
  // Streunende package-lock.json in ~ und ~/Documents verwirren die Root-Erkennung
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
