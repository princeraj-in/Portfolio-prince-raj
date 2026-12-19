import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import chatHandler from "./api/chat.js";
import healthHandler from "./api/health.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// API routes - delegate to the serverless function handlers
app.all("/api/chat", (req, res) => chatHandler(req as any, res as any));
app.all("/api/health", (req, res) => healthHandler(req as any, res as any));

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Serve dedicated Tectra AI HTML for /chat and /chat/ in dev
    app.get(["/chat", "/chat/"], async (req, res, next) => {
      try {
        const chatHtmlPath = path.resolve(process.cwd(), "chat/index.html");
        const rawHtml = fs.readFileSync(chatHtmlPath, "utf-8");
        const html = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    const chatDistHtml = path.join(distPath, "chat", "index.html");

    // Serve dedicated Tectra AI HTML for /chat and /chat/ before static/SPA fallback
    app.get(["/chat", "/chat/"], (_req, res) => {
      if (fs.existsSync(chatDistHtml)) {
        return res.sendFile(chatDistHtml);
      }
      return res.sendFile(path.join(distPath, "index.html"));
    });

    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
