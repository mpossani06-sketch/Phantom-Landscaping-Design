/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Placeholder photos are served from Unsplash. When you swap in your own
    // Higgsfield / real project photos, drop them in /public/images and point
    // next/image at the local path instead — then you can remove this block.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
