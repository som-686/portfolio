import { useEffect, useRef } from 'react'
import { RotateCcw, X } from 'lucide-react'
import { itemIndex } from '../content/portfolio.js'
import { parseAnswer } from '../lib/answers.js'
import { AskBar, Suggestions } from './Pages.jsx'

function Answer({ msg, onCite, activeItem }) {
  const { parts, citations } = msg.fallback ? { parts: [{ type: 'text', value: msg.content }], citations: msg.ids } : parseAnswer(msg.content)
  if (msg.pending && !msg.content) return <div className="typing" aria-label="Thinking"><i /><i /><i /></div>
  return (
    <div className="ans">
      <p>
        {parts.map((p, i) => p.type === 'text'
          ? <span key={i}>{p.value}</span>
          : <button key={i} className="n" onClick={() => onCite(p.id)} aria-label={`Source ${p.n}: ${itemIndex.get(p.id).title}`}>{p.n}</button>)}
      </p>
      {!msg.pending && citations.length > 0 && (
        <div className="srcs">
          {citations.map((id, i) => {
            const it = itemIndex.get(id)
            return (
              <button key={id} className={`src ${activeItem === id ? 'active' : ''}`} onClick={() => onCite(id)}>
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

// A dark "island": a pill at the bottom of the screen that opens into the chat.
// Docks to the right on wide screens so the cited source stays visible.
export default function ChatDock({ open, onOpen, messages, busy, onAsk, onJd, onCite, onClose, onReset, activeItem }) {
  const logRef = useRef(null)
  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)
      if (e.key === '/' && !typing && !open) { e.preventDefault(); onOpen() }
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpen, onClose])

  if (!open) {
    return (
      <button className="island" onClick={onOpen} aria-label="Ask Som anything (shortcut: /)">
        <span className="eyes" aria-hidden="true"><i /><i /></span>
        <span className="t">Ask Som anything</span>
        <kbd aria-hidden="true">/</kbd>
      </button>
    )
  }

  return (
    <aside className="island is-open" aria-label="Ask Som">
      <div className="ihead">
        <span className="eyes" aria-hidden="true"><i /><i /></span>
        <span className="t">Ask Som anything</span>
        {messages.length > 0 && <button className="ibtn" onClick={onReset} aria-label="New conversation" title="New conversation"><RotateCcw size={15} /></button>}
        <button className="ibtn" onClick={onClose} aria-label="Close" title="Close (Esc)"><X size={18} /></button>
      </div>
      <div className="log" ref={logRef} aria-live="polite" aria-busy={busy}>
        <p className="hint">I answer from Som’s portfolio only and point you to the source on the page. Hiring? Paste a job description and I’ll map his experience to it.</p>
        {messages.length === 0 && <div className="sugs"><Suggestions onAsk={onAsk} onJd={onJd} className="sug" /></div>}
        {messages.map((m, i) => m.role === 'user'
          ? <div key={i} className="uq">{m.content}</div>
          : <Answer key={i} msg={m} onCite={onCite} activeItem={activeItem} />)}
      </div>
      <AskBar onAsk={onAsk} id="ask-dock" dark placeholder="Ask, or paste a job description…" disabled={busy} />
      <p className="inote">AI can make mistakes. Check the highlighted source.</p>
    </aside>
  )
}
