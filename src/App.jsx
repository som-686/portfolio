import { useCallback, useEffect, useRef, useState } from 'react'
import { MessageCircle, Moon, Sun } from 'lucide-react'
import { categories, itemIndex, profile } from './content/portfolio.js'
import { navigate, useRoute } from './lib/router.js'
import { localSearch, parseAnswer, streamAnswer } from './lib/answers.js'
import { FrontPage, SectionPage } from './components/Pages.jsx'
import ChatDock from './components/ChatDock.jsx'

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') } catch { return null }
  })
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme
    else delete document.documentElement.dataset.theme
  }, [theme])
  const isDark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const toggle = () => {
    const next = isDark ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
  }
  return { isDark, toggle }
}

export default function App() {
  const route = useRoute()
  const { isDark, toggle } = useTheme()
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [busy, setBusy] = useState(false)
  const abortRef = useRef(null)

  const category = categories.find((c) => c.id === route.category)
  const lastAnswer = [...messages].reverse().find((m) => m.role === 'assistant' && !m.pending)
  const citations = lastAnswer ? (lastAnswer.fallback ? lastAnswer.ids : parseAnswer(lastAnswer.content).citations) : []

  useEffect(() => {
    document.title = category ? `${category.navTitle} · ${profile.name}` : `${profile.name} · ${profile.role}`
  }, [category])

  const cite = useCallback((id) => {
    const it = itemIndex.get(id)
    if (it) navigate(`${it.categoryId}/${id}`, { cite: true })
  }, [])

  const ask = useCallback(async (question) => {
    if (busy) return
    setChatOpen(true)
    const history = [...messages.filter((m) => !m.pending && !m.fallback).map(({ role, content }) => ({ role, content })), { role: 'user', content: question }]
    setMessages((ms) => [...ms, { role: 'user', content: question }, { role: 'assistant', content: '', pending: true }])
    setBusy(true)
    const update = (patch) => setMessages((ms) => [...ms.slice(0, -1), { ...ms[ms.length - 1], ...patch }])
    abortRef.current = new AbortController()
    try {
      const full = await streamAnswer(history, (text) => update({ content: text }), abortRef.current.signal)
      update({ content: full, pending: false })
      const first = parseAnswer(full).citations[0]
      if (first) cite(first)
    } catch (err) {
      if (err.name === 'AbortError') return
      const ids = localSearch(question)
      const why = err.status === 429 ? 'You have asked a lot of questions in a short time.' : 'I couldn’t reach the AI just now.'
      update({
        pending: false, fallback: true, ids,
        content: ids.length ? `${why} These parts of the portfolio look most relevant:` : `${why} Try exploring the sections, or email ${profile.email}.`,
      })
      if (ids[0]) cite(ids[0])
    } finally {
      setBusy(false)
    }
  }, [busy, messages, cite])

  const reset = () => { abortRef.current?.abort(); setMessages([]); setBusy(false) }
  const close = () => { abortRef.current?.abort(); setBusy(false); setChatOpen(false) }

  return (
    <div className={chatOpen ? 'chat-open' : ''}>
      <a className="sr-only skip" href="#/" onClick={(e) => { e.preventDefault(); document.getElementById('content')?.focus() }}>Skip to content</a>
      <header className="masthead">
        <div className="container">
          <a className="wordmark" href="#/">Som Chakravarty<span>.</span></a>
          <nav className="mast-nav" aria-label="Sections">
            {categories.map((c) => <a key={c.id} href={`#/${c.id}`} aria-current={c.id === route.category ? 'page' : undefined}>{c.navTitle}</a>)}
          </nav>
          <div className="mast-actions">
            <button className="icon-btn" onClick={toggle} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>{isDark ? <Sun size={16} /> : <Moon size={16} />}</button>
            {!chatOpen && <button className="btn btn-primary" onClick={() => setChatOpen(true)}><MessageCircle size={16} aria-hidden="true" />Ask Som</button>}
          </div>
        </div>
      </header>

      {chatOpen && (
        <ChatDock messages={messages} busy={busy} onAsk={ask} onCite={cite} onClose={close} onReset={reset} activeItem={route.item} />
      )}

      <main id="content" className="main" tabIndex={-1} style={{ outline: 'none' }}>
        {category ? <SectionPage c={category} route={route} citations={citations} /> : <FrontPage onAsk={ask} />}
        <footer className="site-foot">
          <div className="container">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <span style={{ marginLeft: 'auto' }}>{profile.location}</span>
          </div>
        </footer>
      </main>
    </div>
  )
}
