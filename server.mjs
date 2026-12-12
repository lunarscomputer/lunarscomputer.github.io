import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const port = Number(process.env.PORT) || 4173;

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", "http://localhost");
    const requested = decodeURIComponent(url.pathname);
    const relative = normalize(requested).replace(/^(\.\.[/\\])+/, "");
    let path = join(root, relative);

    if (!path.startsWith(root)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    if ((await stat(path)).isDirectory()) {
      path = join(path, "index.html");
    }

    const body = await readFile(path);
    const extension = extname(path);
    const isAsset = [".ico", ".png", ".webp", ".woff2"].includes(extension);
    response.writeHead(200, {
      "Content-Type": types[extension] ?? "application/octet-stream",
      "Cache-Control": isAsset ? "public, max-age=86400" : "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, () => {
  console.log(`Lunars Computer Company running at http://localhost:${port}`);
});
