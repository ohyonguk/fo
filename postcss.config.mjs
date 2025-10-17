/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},  // ← tailwindcss에서 이렇게 변경
    autoprefixer: {},
  },
};

export default config;