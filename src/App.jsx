import { useCallback, useEffect, useRef, useState } from 'react'
import { categories, itemIndex, profile } from './content/portfolio.js'
import { navigate, useRoute } from './lib/router.js'
import { localSearch, parseAnswer, streamAnswer } from './lib/answers.js'
import { FrontPage, SectionPage } from './components/Pages.jsx'
import ChatDock from './components/ChatDock.jsx'

const NAV = [['path', 'Path'], ['impact', 'Impact'], ['work', 'Work'], ['skills', 'Skills'], ['writing', 'Writing'], ['contact', 'Contact']]

// Front-page anchors live alongside hash routes, so scroll to them by hand.
function goAnchor(e, id) {
  e.preventDefault()
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (window.location.hash.replace(/^#\/?/, '')) { navigate(''); setTimeout(scroll, 60) } else scroll()
}

export default function App() {
  const route = useRoute()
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

  useEffect(() => {
    document.body.classList.toggle('ask-open', chatOpen)
  }, [chatOpen])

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

  const openJd = useCallback(() => {
    setChatOpen(true)
    setTimeout(() => {
      const el = document.getElementById('ask-dock')
      if (el) { el.placeholder = 'Paste the job description here…'; el.focus() }
    }, 60)
  }, [])

  const reset = () => { abortRef.current?.abort(); setMessages([]); setBusy(false) }
  const close = useCallback(() => { abortRef.current?.abort(); setBusy(false); setChatOpen(false) }, [])
  const open = useCallback(() => setChatOpen(true), [])

  return (
    <>
      <a className="sr-only skip" href="#content" onClick={(e) => { e.preventDefault(); document.getElementById('content')?.focus() }}>Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="mark" href="#/" aria-label={`${profile.name}, home`}>SOM<b>/</b>C.</a>
          <nav className="links" aria-label="Sections">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={(e) => goAnchor(e, id)}>{label}<b>.</b></a>)}
          </nav>
          {profile.resume
            ? <a className="btn btn-ink" href={profile.resume} download>Résumé</a>
            : <a className="btn btn-ink" href="#contact" onClick={(e) => goAnchor(e, 'contact')}>Get in touch</a>}
        </div>
      </header>

      <ChatDock open={chatOpen} onOpen={open} messages={messages} busy={busy} onAsk={ask} onJd={openJd} onCite={cite} onClose={close} onReset={reset} activeItem={route.item} />

      <main id="content" tabIndex={-1}>
        {category ? <SectionPage c={category} route={route} citations={citations} /> : <FrontPage onAsk={ask} onJd={openJd} />}
      </main>
      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <span className="loc">{profile.location}</span>
        </div>
      </footer>
    </>
  )
}
