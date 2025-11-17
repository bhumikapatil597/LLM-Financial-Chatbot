// pages/api/chat.js
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message is required" });
    }

    // Send to Groq
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // fast, good for chat
      messages: [
        { role: "system", content: "You are a helpful financial assistant. Answer about loans, banking, or finance in simple terms." },
        { role: "user", content: message }
      ]
    });

    const reply = completion.choices[0]?.message?.content || "⚠️ No response";

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "Failed to get response from AI" });
  }
}


