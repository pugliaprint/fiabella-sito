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
