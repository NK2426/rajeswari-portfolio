/** Static export so the site can be hosted on GitHub Pages.
 *  BASE_PATH is set by the deploy workflow to "/raji-portfolio". */
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
