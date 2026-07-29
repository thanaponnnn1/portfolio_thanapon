import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // R3F uses intrinsic three.js props (<mesh position>, <meshStandardMaterial roughness>)
      // that the DOM-oriented rule flags as unknown.
      "react/no-unknown-property": "off",
    },
  },
];

export default eslintConfig;
