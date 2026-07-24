import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");

await mkdir(join(dist, "server"), { recursive: true });
await mkdir(join(dist, ".openai"), { recursive: true });

await writeFile(
  join(dist, "server", "index.js"),
  `export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`,
  "utf8",
);

await copyFile(
  join(root, ".openai", "hosting.json"),
  join(dist, ".openai", "hosting.json"),
);
