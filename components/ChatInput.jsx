import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form onSubmit={submit} className="flex gap-2 flex-1">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a question: e.g. What is phishing?"
        className="flex-1 p-3 border rounded-lg focus:outline-none"
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={disabled}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-60"
      >
        {disabled ? "…" : "Send"}
      </button>
    </form>
  );
}
