import { copyFile, cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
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

const unusedDeploymentAssets = [
  "references",
  "extracted",
  "scenes/la_magia_di_fiabella_sta_arrivando.png",
  "scenes/la_magia_della_voce_e_della_storia.png",
  "scenes/fiabella_un_mondo_di_storie_magiche.png",
  "scenes/magia_della_buonanotte_con_fiabella.png",
  "scenes/un_avventura_fiabesca_tra_fiori_e_castelli.png",
  "backgrounds/hero-regno-fiabella.webp",
  "backgrounds/hero-regno-fiabella-mobile.webp",
  "backgrounds/app-showcase.webp",
  "screenshots/promo-quattro-lingue.webp",
  "brand/fiabella-icon-512.png",
];

for (const asset of unusedDeploymentAssets) {
  await rm(join(client, asset), { recursive: true, force: true });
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

for (const entry of await readdir(dist, { withFileTypes: true })) {
  if (![".openai", "client", "server"].includes(entry.name)) {
    await rm(join(dist, entry.name), { recursive: true, force: true });
  }
}
