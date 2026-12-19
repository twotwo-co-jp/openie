import type { NextConfig } from "next";

const config: NextConfig = {
  // ワークスペースパッケージは TS ソースのまま配布されるためトランスパイル対象にする
  transpilePackages: ["@openie/calc", "@openie/data"],
};

export default config;
