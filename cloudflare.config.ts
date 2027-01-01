// Static files only. Deploy with: node build.mjs --page && cf deploy public
export default {
  worker: {
    name: "button-up",
    compatibilityDate: "2026-12-31",
    domains: ["buttonup.jonstuebe.com"],
  },
};
