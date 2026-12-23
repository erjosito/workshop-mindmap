import http from "node:http";
import { readFile } from "node:fs/promises";

const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/index.html", ["index.html", "text/html"]],
  ["/favicon.svg", ["favicon.svg", "image/svg+xml"]],
  ["/style.css", ["style.css", "text/css"]],
  ["/app.js", ["app.js", "text/javascript"]],
  ["/model.js", ["model.js", "text/javascript"]],
  ["/i18n.js", ["i18n.js", "text/javascript"]],
  ["/interactions.js", ["interactions.js", "text/javascript"]],
  ["/mindmap.ja.md", ["mindmap.ja.md", "text/plain"]],
  ["/mindmap.md", ["mindmap.md", "text/plain"]],
  ["/docs/", ["docs/index.html", "text/html"]],
  ["/docs/index.html", ["docs/index.html", "text/html"]],
  ["/docs/guide.css", ["docs/guide.css", "text/css"]],
  ["/docs/mindmap-overview.png", ["docs/mindmap-overview.png", "image/png"]],
  ["/docs/presentation-flow.png", ["docs/presentation-flow.png", "image/png"]],
  ["/docs/relationship-explorer.png", ["docs/relationship-explorer.png", "image/png"]]
]);
const port = Number(process.env.PORT || 4173);
const server = http.createServer(async (request, response) => {
  const allowedHosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
  if (!allowedHosts.has(request.headers.host)) {
    response.writeHead(403).end("Host not allowed.");
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Read-only server.");
    return;
  }
  const pathname = request.url.split("?")[0];
  if (pathname === "/docs") {
    response.writeHead(308, { Location: "/docs/" }).end();
    return;
  }
  const file = files.get(pathname);
  if (!file) { response.writeHead(404).end("Not found."); return; }
  try {
    const content = await readFile(new URL(file[0], import.meta.url));
    response.writeHead(200, {
      "Content-Type": file[1].startsWith("text/") ? `${file[1]}; charset=utf-8` : file[1],
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch (error) {
    console.error(`Cannot serve ${file[0]}:`, error.message);
    response.writeHead(500).end("Unable to read the requested file. Check the server console.");
  }
});
server.on("error", error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, "127.0.0.1", () => console.log(`Mindmap ready at http://127.0.0.1:${port}`));
