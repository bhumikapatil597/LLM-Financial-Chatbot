<main className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-sky-50 to-white">
  <div className="w-full max-w-3xl h-[80vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden">
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((m, i) => (
        <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`${
              m.role === "user"
                ? "bg-indigo-600 text-white rounded-br-none"
                : "bg-gray-100 text-gray-900 rounded-bl-none"
            } px-4 py-2 rounded-2xl max-w-[70%] whitespace-pre-wrap`}
          >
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
      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow disabled:opacity-50"
        disabled={loading}
      >
        Send
      </button>
    </form>
  </div>
</main>

