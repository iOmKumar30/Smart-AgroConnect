import { useRef, useState } from "react";

// Decide provider at runtime
const PROVIDER = import.meta.env.VITE_CHAT_PROVIDER || "gemini"; // "gemini" | "perplexity"

const SYSTEM_PROMPT = `
You are KrishiMitra, a helpful agriculture tutor for Indian farmers.
Focus: agritech, modern techniques, soil health, irrigation, IPM, climate-smart practices, government schemes, and safety.
Be concise, stepwise, and actionable. Prefer SI + common local units, warn about regional variation.
When unsure, ask clarifying questions briefly.
`;

export function useAgriChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Namaste! Ask me anything about crops, soil, irrigation, pests, or government schemes.\n\nTry:\n• Best wheat variety for Bihar rabi?\n• Drip vs sprinkler for tomatoes?\n• Fall armyworm control in maize?",
    },
  ]);

  const [thinking, setThinking] = useState(false);
  const controllerRef = useRef(null);

  const callGemini = async (history, userText) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    // Build contents from your chat history
    const sys = { role: "user", parts: [{ text: SYSTEM_PROMPT.trim() }] };
    const prior = history.map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));
    const last = { role: "user", parts: [{ text: userText }] };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [sys, ...prior, last] }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        `Gemini error ${res.status}: ${err?.error?.message || res.statusText}`
      );
    }

    const json = await res.json();
    const text =
      json?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
    return text || "Sorry, no response.";
  };

  const callPerplexity = async (history, userText) => {
    const apiKey = import.meta.env.VITE_PERPLEXITY_API_KEY;
    const url = "https://api.perplexity.ai/chat/completions";
    const body = {
      model: "sonar-small-online", // fast + browsing
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: userText },
      ],
      temperature: 0.3,
    };
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    const text =
      json?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";
    return text;
  };

  const send = async (text) => {
    const newUser = { role: "user", content: text };
    setMessages((prev) => [...prev, newUser]);
    setThinking(true);
    try {
      const history = messages; // current history without the new assistant output
      const reply =
        PROVIDER === "perplexity"
          ? await callPerplexity(history, text)
          : await callGemini(history, text);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setThinking(false);
    }
  };

  return { messages, thinking, send };
}
