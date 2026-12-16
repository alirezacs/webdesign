import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const PORT = 3001;
const DB_PATH = path.join(process.cwd(), "db.json");

async function readAds() {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data.ads) ? data.ads : [];
  } catch (error) {
    // If db.json is deleted or empty/invalid, there are no saved ads.
    if (error.code === "ENOENT" || error instanceof SyntaxError) return [];
    throw error;
  }
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5173");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url !== "/ads") {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: "Not found" }));
  }

  try {
    if (req.method === "GET") {
      const ads = await readAds();
      res.writeHead(200);
      return res.end(JSON.stringify(ads));
    }

    if (req.method === "POST") {
      let body = "";
      for await (const chunk of req) body += chunk;
      const incoming = JSON.parse(body || "{}");
      if (!incoming.title || !incoming.description) {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: "Title and description are required." }));
      }
      const ads = await readAds();
      const savedAd = {
        id: Date.now().toString(),
        title: String(incoming.title).slice(0, 70),
        category: String(incoming.category || "Other").slice(0, 30),
        description: String(incoming.description).slice(0, 180)
      };
      ads.push(savedAd);
      await fs.writeFile(DB_PATH, JSON.stringify({ ads }, null, 2), "utf8");
      res.writeHead(201);
      return res.end(JSON.stringify(savedAd));
    }

    res.writeHead(405);
    return res.end(JSON.stringify({ error: "Method not allowed" }));
  } catch (error) {
    console.error(error);
    res.writeHead(500);
    return res.end(JSON.stringify({ error: "Server error" }));
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Ads API running at http://127.0.0.1:${PORT}/ads`);
});