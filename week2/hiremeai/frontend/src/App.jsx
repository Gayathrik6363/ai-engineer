import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { profile } from "./profile";
import "./App.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/chat`;

const SUGGESTIONS = [
  "What are your key skills?",
  "Tell me about your experience",
  "What projects have you built?",
  "What is your education?",
];

function Avatar() {
  const [failed, setFailed] = useState(false);
  const initials = profile.name.slice(0, 1).toUpperCase();

  if (failed) {
    return <div className="avatar avatar-fallback" aria-hidden="true">{initials}</div>;
  }
  return (
    <img
      className="avatar"
      src={profile.photo}
      alt={`Photo of ${profile.name}`}
      onError={() => setFailed(true)}
    />
  );
}

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `Hi, I'm ${profile.name}'s AI assistant. What would you like to know about her?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function ask(question) {
    const q = question.trim();
    if (!q || loading) return;

    setStarted(true);
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.answer || "I didn't get an answer. Please try again." },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "error",
          text: `Couldn't reach the server. Check that the backend is running at ${API_URL} and try again.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask(input);
    }
  }

  return (
    <div className="app">
      <header className="profile">
        <Avatar />
        <div className="profile-text">
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="tagline">{profile.tagline}</p>
          <nav className="links" aria-label="Profile links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.role === "bot" ? <ReactMarkdown>{m.text}</ReactMarkdown> : m.text}
          </div>
        ))}
        {loading && (
          <div className="msg bot">
            <span className="typing" aria-label="Typing">
              <i></i><i></i><i></i>
            </span>
          </div>
        )}
        <div ref={bottomRef} />
      </main>

      {!started && (
        <div className="chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about my work"
          aria-label="Your question"
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}