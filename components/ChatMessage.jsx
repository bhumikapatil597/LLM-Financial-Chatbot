export default function ChatMessage({ role, content, sources = [] }) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] p-3 rounded-xl ${
          role === "user" ? "bg-blue-600 text-white" : "bg-white text-slate-900 shadow-sm"
        }`}
      >
        <div style={{ whiteSpace: "pre-wrap" }}>{content}</div>

        {sources && sources.length > 0 && (
          <div className="mt-2 text-xs text-slate-600">
            <div className="font-semibold">Sources:</div>
            <ul className="list-disc ml-5 break-words">
              {sources.map((s, i) => (
                <li key={i}>
                  <a href={s} target="_blank" rel="noreferrer" className="underline">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
