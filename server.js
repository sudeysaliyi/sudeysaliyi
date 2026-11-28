const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const ROOT = __dirname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".md": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer(function (request, response) {

  let urlPath = decodeURIComponent(request.url.split("?")[0]);

  if (urlPath === "/") {
    urlPath = "/index.html";
  }

  const filePath = path.join(ROOT, urlPath);

  if (!filePath.startsWith(ROOT + path.sep)) {
    return sendText(response, 403, "403 Forbidden");
  }

  fs.readFile(filePath, function (error, content) {
    if (!error) {
      return sendFile(response, filePath, content);
    }

    fs.readFile(filePath + ".html", function (error2, content2) {
      if (!error2) {
        return sendFile(response, filePath + ".html", content2);
      }

      sendText(response, 404, "404 Not Found");
    });
  });
});

function sendFile(response, filePath, content) {
  const extension = path.extname(filePath).toLowerCase();
  const type = TYPES[extension] || "application/octet-stream";

  response.writeHead(200, { "Content-Type": type });
  response.end(content);
}

function sendText(response, status, message) {
  response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

server.listen(PORT, function () {
  console.log("Portfolio is running at http://localhost:" + PORT);
});
