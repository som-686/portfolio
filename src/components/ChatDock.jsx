import { useEffect, useRef } from 'react'
import { RotateCcw, X } from 'lucide-react'
import { itemIndex, starterQuestions } from '../content/portfolio.js'
import { parseAnswer } from '../lib/answers.js'
import { AskBar } from './Pages.jsx'

function Answer({ msg, onCite, activeItem }) {
  const { parts, citations } = msg.fallback ? { parts: [{ type: 'text', value: msg.content }], citations: msg.ids } : parseAnswer(msg.content)
  if (msg.pending && !msg.content) return <div className="typing" aria-label="Thinking"><span /><span /><span /></div>
  return (
    <div className="a">
      <p>
        {parts.map((p, i) => p.type === 'text'
          ? <span key={i}>{p.value}</span>
          : <button key={i} className="cite-n" onClick={() => onCite(p.id)} aria-label={`Source ${p.n}: ${itemIndex.get(p.id).title}`}>{p.n}</button>)}
      </p>
      {!msg.pending && citations.length > 0 && (
        <div className="sources">
          {citations.map((id, i) => {
            const it = itemIndex.get(id)
            return (
              <button key={id} className={`source ${activeItem === id ? 'active' : ''}`} onClick={() => onCite(id)}>
                <span className="n">{i + 1}</span>
                <span>{it.title}<small>{it.categoryTitle}</small></span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function ChatDock({ messages, busy, onAsk, onCite, onClose, onReset, activeItem }) {
  const logRef = useRef(null)
  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  return (
    <aside className="chat" aria-label="Ask Som">
      <div className="chat-head">
        <div>
          <div className="title">Ask Som</div>
          <div className="sub">AI answers, with sources highlighted on the page</div>
        </div>
        <div className="actions">
          {messages.length > 0 && <button className="icon-btn" onClick={onReset} aria-label="New conversation" title="New conversation"><RotateCcw size={16} /></button>}
          <button className="icon-btn" onClick={onClose} aria-label="Close chat" title="Close"><X size={18} /></button>
        </div>
      </div>
      <div className="chat-log" ref={logRef} aria-live="polite" aria-busy={busy}>
        {messages.length === 0 && (
          <div className="chat-empty">
            <span className="label">Try asking</span>
            {starterQuestions.map((q) => <button key={q} className="chip" onClick={() => onAsk(q)}>{q}</button>)}
          </div>
        )}
        {messages.map((m, i) => m.role === 'user'
          ? <div key={i} className="q">{m.content}</div>
          : <Answer key={i} msg={m} onCite={onCite} activeItem={activeItem} />)}
      </div>
      <div className="chat-foot">
        <AskBar onAsk={onAsk} autoFocus placeholder="Ask a follow-up…" disabled={busy} />
        <p className="note">AI can make mistakes. Check the highlighted source.</p>
      </div>
    </aside>
  )
}
