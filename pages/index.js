// pages/index.js
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "👋 Hello! I’m your financial assistant." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const text = input.trim();
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      const reply = data?.reply ?? "⚠️ No reply from server";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: `⚠️ Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-700 text-white p-4 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="text-2xl">💵</div>
          <h1 className="text-xl font-semibold">Financial Chatbot</h1>
        </div>
      </header>

      <main className="flex-1 p-6">
        <div className="chat-container bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`${m.role === "user" ? "bg-indigo-600 text-white rounded-br-none" : "bg-gray-100 text-gray-900 rounded-bl-none"} px-4 py-2 rounded-2xl max-w-[70%] whitespace-pre-wrap`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && <div className="text-sm text-gray-500">Assistant is typing…</div>}
            <div ref={endRef} />
          </div>

          <form className="p-4 bg-gray-50 flex gap-3 items-center" onSubmit={sendMessage}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about loans, interest, fraud, etc."
              className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow disabled:opacity-50" disabled={loading}>
              Send
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
