const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname);
const PORT = Number.parseInt(process.env.PORT || "3000", 10);
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
};

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(message);
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    return sendText(response, 405, "Method not allowed");
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    return sendText(response, 400, "Invalid URL");
  }

  const relativePath = pathname.replace(/^\/+/, "") || "index.html";
  let filePath = path.resolve(ROOT, relativePath);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    return sendText(response, 403, "Forbidden");
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError) return sendText(response, 404, "Not found");
    if (stats.isDirectory()) filePath = path.join(filePath, "index.html");

    fs.stat(filePath, (indexError, fileStats) => {
      if (indexError || !fileStats.isFile()) return sendText(response, 404, "Not found");

      const contentType = MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
      response.writeHead(200, {
        "Content-Type": contentType,
        "Content-Length": fileStats.size,
        "Cache-Control": path.basename(filePath) === "index.html" ? "no-store" : "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "same-origin",
      });

      if (request.method === "HEAD") return response.end();
      fs.createReadStream(filePath).pipe(response);
    });
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`VadoBus is listening on 0.0.0.0:${PORT}`);
});
