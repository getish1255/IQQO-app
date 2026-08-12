import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI lazily/safely
  const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set.");
    }
    return new GoogleGenAI({ apiKey });
  };

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      organization: "Oromia Agricultural Research Institute (IQQO)",
      timestamp: new Date().toISOString()
    });
  });

  // Proxy endpoint to fetch Google Sheets CSV / TSV data securely without CORS issues
  app.get("/api/sheets/fetch-csv", async (req, res) => {
    try {
      const { sheetId, sheetName, gid } = req.query;
      if (!sheetId || typeof sheetId !== "string") {
        return res.status(400).json({ error: "sheetId parameter is required" });
      }

      let fetchUrl = "";
      if (gid) {
        fetchUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
      } else if (sheetName) {
        const encodedSheet = encodeURIComponent(String(sheetName));
        fetchUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodedSheet}`;
      } else {
        fetchUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;
      }

      const response = await fetch(fetchUrl);
      if (!response.ok) {
        return res.status(response.status).json({
          error: `Failed to fetch Google Sheet data (${response.statusText}). Make sure the Google Sheet is shared as 'Anyone with the link can view' or pubished to web.`
        });
      }

      const csvText = await response.text();
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      return res.send(csvText);
    } catch (err: any) {
      console.error("Error proxying Google Sheet fetch:", err);
      return res.status(500).json({ error: err.message || "Failed to fetch Google Sheet" });
    }
  });

  // AI Research Assistant endpoint using Gemini
  app.post("/api/ai/research-assistant", async (req, res) => {
    try {
      const { query, contextData } = req.body;
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }

      const ai = getAI();
      const model = "gemini-2.5-flash";

      const systemInstruction = `You are the AI Agricultural Knowledge & Advisory Officer for Oromia Agricultural Research Institute (Insiititiyuutii Qorannoo Qonna Oromiyaa - IQQO).
You have authoritative expertise in crop varieties, livestock breeds, soil management, natural resources, agricultural engineering, coffee & tea, biotechnology, food science, and socioeconomics across Oromia's 18 Research Centers and 10 Research Directorates.
Provide clear, practical, evidence-based responses in both English and Afaan Oromoo where appropriate.
Format responses cleanly using Markdown headers, bullet points, and actionable agricultural recommendations.`;

      const prompt = `Context Data from OARI Live Database/Sheets:
${JSON.stringify(contextData || {}, null, 2)}

User Question: ${query}`;

      const result = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.4
        }
      });

      res.json({ answer: result.text });
    } catch (err: any) {
      console.error("AI Assistant error:", err);
      res.status(500).json({
        error: err.message || "Failed to process AI agricultural query"
      });
    }
  });

  // Vite development middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Oromia Agricultural Research Institute server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
