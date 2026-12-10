/** Static export, hosted on Netlify (no base path) or GitHub Pages.
 *  BASE_PATH is set by the GitHub Pages workflow to "/<repo-name>". */
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // so links to files in /public work under a base path
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
