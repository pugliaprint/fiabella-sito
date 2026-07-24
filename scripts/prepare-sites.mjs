import { copyFile, cp, mkdir, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const client = join(dist, "client");

await mkdir(join(dist, "server"), { recursive: true });
await mkdir(join(dist, ".openai"), { recursive: true });
await mkdir(client, { recursive: true });

for (const entry of await readdir(dist, { withFileTypes: true })) {
  if ([".openai", "client", "server"].includes(entry.name)) {
    continue;
  }

  await cp(join(dist, entry.name), join(client, entry.name), {
    recursive: entry.isDirectory(),
    force: true,
  });
}

await writeFile(
  join(dist, "server", "index.js"),
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.redirect(new URL("/it/", url), 307);
    }

    let response = await env.ASSETS.fetch(request);
    const isDocumentRoute =
      request.method === "GET" &&
      response.status === 404 &&
      !url.pathname.split("/").pop()?.includes(".");

    if (isDocumentRoute) {
      const documentUrl = new URL(url);
      documentUrl.pathname = \`\${url.pathname.replace(/\\/$/, "")}/index.html\`;
      response = await env.ASSETS.fetch(new Request(documentUrl, request));
    }

    return response;
  },
};
`,
  "utf8",
);

await copyFile(
  join(root, ".openai", "hosting.json"),
  join(dist, ".openai", "hosting.json"),
);
