import path from "node:path";

const mode = process.env.QUIZ_BUILD_MODE === "preview" ? "preview" : "public";
export default {
  output: "export",
  trailingSlash: true,
  distDir: mode === "preview" ? "out-preview" : "out",
  devIndicators: false,
  experimental: { useTypeScriptCli: false, cpus: 2 },
  webpack(config) {
    config.resolve.alias["quiz-content"] = path.resolve(
      "generated",
      mode + ".json",
    );
    return config;
  },
};
