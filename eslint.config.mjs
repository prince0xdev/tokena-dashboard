import next from "eslint-config-next";

const config = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...next,
  { rules: { "max-lines": ["error", { max: 100 }] } },
];
export default config;
