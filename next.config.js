/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  // Emits a self-contained `.next/standalone/server.js` with only the traced node_modules, which
  // keeps the Docker runtime image small. See `Dockerfile`.
  output: "standalone",

  // PGlite (the browser database) has Node-only branches that import `node:fs`, `node:module`, …
  // Its package.json maps those modules to `false` for browsers, but webpack doesn't apply that to
  // the `node:` scheme, so strip the scheme in client bundles. The branches never run there.
  // Turbopack (`pnpm dev`) handles them without help, so it needs no matching config; that's why
  // dev prints "Webpack is configured while Turbopack is not", which is safe to ignore here.
  webpack: (webpackConfig, { isServer, webpack }) => {
    if (!isServer) {
      webpackConfig.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /^node:/,
          /** @param {{ request: string }} resource */
          (resource) => {
            resource.request = resource.request.replace(/^node:/, "");
          },
        ),
      );
    }
    return webpackConfig;
  },
};

export default config;
