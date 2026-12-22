import js from "@eslint/js";

export default [
  {
    ignores: [
      "node_modules/**",
      "actions-runner/**",
      "coverage/**"
    ]
  },
  js.configs.recommended,
  {
    files: ["server.js", "test/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        module: "readonly",
        process: "readonly",
        __dirname: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        Date: "readonly",
        JSON: "readonly"
      }
    }
  }
];

