// tsc emits dist/Icon.d.ts; publish it as index.d.ts (CommonJS) and index.d.mts (ESM).
import { copyFileSync, renameSync } from "node:fs";

renameSync("dist/Icon.d.ts", "dist/index.d.ts");
copyFileSync("dist/index.d.ts", "dist/index.d.mts");
