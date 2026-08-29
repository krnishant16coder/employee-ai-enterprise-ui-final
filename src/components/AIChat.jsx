import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { aiApi } from "../services/api";

export default function AIChat({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I can answer questions about your employee data. Ask about employees, departments, roles, salaries or workforce trends."
    }
  ]);

  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(value = question) {
    const text = value.trim();

    if (!text || busy) return;

    setMessages(current => [
      ...current,
      { role: "user", text }
    ]);

    setQuestion("");
    setBusy(true);

    try {
      const response = await aiApi.ask(text);
      const data = response.data;

      const answer =
        data?.answer ??
        data?.response ??
        data?.message ??
        data?.result ??
        "The AI service returned an empty response.";

      setMessages(current => [
        ...current,
        {
          role: "assistant",
          text: String(answer)
        }
      ]);
    } catch (error) {
      setMessages(current => [
        ...current,
        {
          role: "assistant",
          text: `I couldn't complete that request. ${error.message}`
        }
      ]);
    } finally {
      setBusy(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    ask();
  }

  return (
    <div className="ai-overlay">
      <div className="ai-panel">
        <div className="ai-header">
          <div className="ai-brand">
            <div className="ai-brand-icon">
              <Bot size={19} />
            </div>

            <div>
              <strong>Employee AI</strong>
              <span>Enterprise assistant</span>
            </div>
          </div>

          <button className="close-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="ai-messages">
          {messages.map((message, index) => (
            <div
              className={`ai-message ${message.role}`}
              key={`${message.role}-${index}`}
            >
              {message.text}
            </div>
          ))}

          {busy && (
            <div className="ai-message assistant">
              Thinking…
            </div>
          )}
        </div>

        <div className="quick-questions">
          <button onClick={() => ask("How many active employees are there?")}>
            Active employees
          </button>

          <button onClick={() => ask("Give me a department summary.")}>
            Department summary
          </button>

          <button onClick={() => ask("Which employees are in Design?")}>
            Design employees
          </button>
        </div>

        <form className="ai-input" onSubmit={submit}>
          <input
            value={question}
            onChange={event => setQuestion(event.target.value)}
            placeholder="Ask about your employees..."
          />

          <button type="submit" disabled={busy || !question.trim()}>
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
