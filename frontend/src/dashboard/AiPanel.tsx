import { useState, type FormEvent } from "react";
import type { Trend } from "../data";
import { getToken } from "../auth";
import { CloseIcon, SendIcon, SparklesIcon } from "../icons";

interface Msg {
  role: "user" | "ai";
  text: string;
}

export default function AiPanel({
  trend,
  onClose,
}: {
  trend: Trend;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(e: FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: q }]);
    setBusy(true);
    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ trend: trend.name, question: q }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "ai", text: data.answer ?? "No response." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "ai", text: "Couldn't reach the AI service." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="ai-panel" aria-label="AI assistant">
      <div className="ai-head">
        <span className="ai-head-title">
          <SparklesIcon width={18} height={18} /> AI Explanation
        </span>
        <button className="icon-btn ai-close" onClick={onClose} aria-label="Close AI panel">
          <CloseIcon width={18} height={18} />
        </button>
      </div>

      <div className="ai-context">
        <span className="ai-context-emoji">{trend.emoji}</span>
        <div>
          <div className="ai-context-name">{trend.name}</div>
          <div className="ai-context-status">{trend.status}</div>
        </div>
      </div>

      <div className="ai-body">
        <div className="ai-insight">{trend.insight}</div>

        {messages.map((m, i) => (
          <div key={i} className={`ai-msg ai-msg-${m.role}`}>
            {m.text}
          </div>
        ))}
        {busy && <div className="ai-msg ai-msg-ai ai-typing">Thinking…</div>}
      </div>

      <form className="ai-ask" onSubmit={ask}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask about ${trend.name}…`}
        />
        <button type="submit" disabled={busy} aria-label="Send">
          <SendIcon width={18} height={18} />
        </button>
      </form>
    </aside>
  );
}
