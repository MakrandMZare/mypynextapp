/** @type {import('next').NextConfig} */
const nextConfig = {

  module.exports = {
    async rewrites() {
      return [
        {
          source: '/api/crudapp',
          destination: 'http://localhost:8000/crudapp'  // Proxy to Backend
        }
      ]
    }
  }
};

export default nextConfig;
