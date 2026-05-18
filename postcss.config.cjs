/**
 * CommonJS PostCSS config — avoids Windows EINVAL when postcss-load-config
 * resolves ESM `postcss.config.mjs` + string plugin entries.
 */
module.exports = {
  plugins: [require("@tailwindcss/postcss")()],
};
