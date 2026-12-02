// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/server.ts"],
  format: ["esm"],
  dts: { entry: "src/server.ts" },
  clean: true,
  target: "node18",
  sourcemap: false,
});
