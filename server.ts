import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent for telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// AI Explanation endpoint
app.post("/api/explain", async (req, res) => {
  try {
    const { armenian, spanish, question, history } = req.body;

    if (!armenian || !spanish) {
      res.status(400).json({ error: "Armenian and Spanish sentences are required." });
      return;
    }

    const systemInstruction = `You are a professional, encouraging, and expert Spanish language tutor who speaks fluent Armenian and Russian.
The user is an Armenian speaker learning Spanish (A1-A2 level).
Your task is to provide extremely clear, educational, and engaging explanations of Spanish sentences and their Armenian counterparts.
Keep your tone warm, helpful, and focused on practical learning.
When explaining:
- Provide clear bullet points or structural breakdowns.
- Explain verbs (infinitives, conjugations, reflexive pronouns), nouns (gender/number agreement), and prepositions.
- Compare Spanish structures with Armenian syntax to help the user understand *why* it is structured this way (e.g., word order, reflexive verbs like 'me despierto', or prepositional contractions like 'al' and 'del').
- Write explanations primarily in Armenian (Հայերեն), with clear terms in Spanish, and add a brief Russian version if appropriate to ensure complete understanding.
- Do not use overly complex linguistic jargon. Keep it high-yield and easy to digest!`;

    // Build the contents payload for Gemini
    let prompt = `Selected Sentence for Analysis:
Armenian: "${armenian}"
Spanish: "${spanish}"

`;

    if (question) {
      prompt += `User's question about this sentence: "${question}"\nPlease answer this specific question in detail, keeping the learning context in mind.`;
    } else {
      prompt += `Please provide a detailed grammatical and vocabulary breakdown of this sentence. What is the literal meaning of each word, what grammatical rules are used, and how is this sentence structured? Please explain clearly in Armenian.`;
    }

    const contents: any[] = [];

    // Add chat history if present to maintain context
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }

    contents.push({
      role: "user",
      parts: [{ text: prompt }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Failed to generate AI explanation. Please check your API key in Secrets.",
      details: error.message
    });
  }
});

// AI Translation challenge grading endpoint
app.post("/api/grade", async (req, res) => {
  try {
    const { armenian, correctSpanish, userTranslation } = req.body;

    if (!armenian || !correctSpanish || !userTranslation) {
      res.status(400).json({ error: "Missing required fields: armenian, correctSpanish, userTranslation" });
      return;
    }

    const systemInstruction = `You are an expert Spanish language tutor.
The user is translating an Armenian phrase into Spanish.
Your job is to grade the user's Spanish translation (0 to 100 points) and provide constructive, warm, and helpful feedback in Armenian (Հայերեն).
Guidelines:
1. Be supportive. Give credit for correct vocabulary, verb conjugations, and word order.
2. If they have minor accent or spelling errors (e.g. "comoda" instead of "cómoda"), point it out gently but award high points (e.g., 90-95).
3. If their translation is correct but uses a different valid Spanish structure (e.g., "cada día" instead of "todos los días"), accept it fully and award 100 points, explaining why it is also correct!
4. Return a JSON response with exactly this structure:
{
  "score": number, // integer from 0 to 100
  "isCorrect": boolean, // true if score >= 80, else false
  "feedback": "Your warm feedback in Armenian highlighting what they did right and wrong",
  "alternative": "A correct way to write this in Spanish, e.g. the standard version or another alternative"
}`;

    const prompt = `Translate challenge:
Armenian original sentence: "${armenian}"
Reference Spanish translation: "${correctSpanish}"
User's submitted Spanish translation: "${userTranslation}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT" as any,
          properties: {
            score: { type: "INTEGER" as any },
            isCorrect: { type: "BOOLEAN" as any },
            feedback: { type: "STRING" as any },
            alternative: { type: "STRING" as any }
          },
          required: ["score", "isCorrect", "feedback", "alternative"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Grading Error:", error);
    res.status(500).json({
      error: "Failed to grade translation via Gemini AI.",
      details: error.message
    });
  }
});

// Vite Integration Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
