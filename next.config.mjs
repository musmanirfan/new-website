/** @type {import('next').NextConfig} */
const cache = [{ key: "Cache-Control", value: "public, max-age=2592000" }];
const nextConfig = {
  // let browsers keep videos and mockups for a month
  async headers() {
    return ["/videos/:path*", "/work/mockups/:path*"].map((source) => ({ source, headers: cache }));
  },
};
export default nextConfig;
