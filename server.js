
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const APP_NAME = process.env.APP_NAME || "ContainerPulse";
const APP_ENV = process.env.APP_ENV || "Development";

const startTime = Date.now();
const htmlPath = path.join(__dirname, "public", "index.html");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      status: "healthy",
      app: APP_NAME,
      environment: APP_ENV,
      uptime: Math.floor((Date.now() - startTime) / 1000)
    }));
  }

  if (req.url === "/" || req.url === "/index.html") {
    fs.readFile(htmlPath, "utf8", (err, html) => {
      if (err) {
        res.writeHead(500);
        return res.end("Unable to load dashboard");
      }

      const page = html
        .replaceAll("{{APP_NAME}}", APP_NAME)
        .replaceAll("{{APP_ENV}}", APP_ENV);

      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
      });
      res.end(page);
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 - Page not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
  console.log(`Environment: ${APP_ENV}`);
});
