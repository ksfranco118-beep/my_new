/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [], // Ajoutez vos domaines d'images ici
  },
  // Optimisation pour Vercel
  swcMinify: true,
};

module.exports = withPWA(nextConfig);