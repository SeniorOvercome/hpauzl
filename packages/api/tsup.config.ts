// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  target: "es2022",
  sourcemap: false,
});
