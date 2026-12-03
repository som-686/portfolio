import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { categories, profile, starterQuestions } from '../content/portfolio.js'
import Art from './Art.jsx'

export function Cover({ c, className = '', fit }) {
  return (
    <div className={className}>
      {c.image
        ? <img src={c.image} alt={c.imageAlt || ''} loading="lazy" />
        : <Art name={c.art} title={c.navTitle} fit={fit} />}
    </div>
  )
}

export function AskBar({ onAsk, autoFocus = false, placeholder = 'Ask about my work, education, writing…', disabled }) {
  const [q, setQ] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!q.trim() || disabled) return
    onAsk(q.trim())
    setQ('')
  }
  return (
    <form className="askbar" onSubmit={submit} role="search">
      <Sparkles size={18} aria-hidden="true" />
      <label className="sr-only" htmlFor={autoFocus ? 'ask-dock' : 'ask-hero'}>Ask a question about Som</label>
      <input id={autoFocus ? 'ask-dock' : 'ask-hero'} value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} maxLength={400} autoFocus={autoFocus} autoComplete="off" />
      <button className="btn btn-primary" type="submit" disabled={disabled}>Ask</button>
    </form>
  )
}

const href = (c, item) => `#/${c}${item ? `/${item}` : ''}`

function Story({ c, variant = '' }) {
  return (
    <a className={`story ${variant}`} href={href(c.id)}>
      <Cover c={c} className="figure" />
      <div>
        <div className="kicker">{c.kicker}</div>
        <h3>{c.title}</h3>
        <p className="dek">{c.dek}</p>
        <div className="foot">
          <b>{c.stat.value}</b>{c.stat.label}
          <span className="more">{c.items.length} entries →</span>
        </div>
      </div>
    </a>
  )
}

export function FrontPage({ onAsk }) {
  const [lead, ...rest] = categories
  return (
    <div className="container">
      <section className="front-hero">
        <div>
          <span className="eyebrow"><span className="dot" />{profile.availability}</span>
          <h1>Building products where <em>design, product</em> and AI meet.</h1>
          <p className="intro">{profile.intro}</p>
          <AskBar onAsk={onAsk} />
          <div className="chips" aria-label="Suggested questions">
            {starterQuestions.map((q) => <button key={q} className="chip" onClick={() => onAsk(q)}>{q}</button>)}
          </div>
        </div>
        <figure className="portrait">
          <img src={profile.headshot} alt={`Portrait of ${profile.name}`} />
          <figcaption><b>18 years</b><span>UX → Product → AI</span></figcaption>
        </figure>
      </section>

      <div className="edition">
        <h2>Explore the portfolio</h2>
        <span className="label">{categories.length} sections</span>
      </div>
      <section className="stories" aria-label="Sections">
        <Story c={lead} variant="lead" />
        {rest.map((c, i) => <Story key={c.id} c={c} variant={i < 2 ? '' : 'third'} />)}
      </section>
    </div>
  )
}

function Item({ it, cited, citeN, pulseKey }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!cited || !ref.current) return
    const el = ref.current
    el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse')
  }, [cited, pulseKey])
  return (
    <article ref={ref} id={`item-${it.id}`} className={`item ${cited ? 'is-cited' : ''}`} tabIndex={-1} aria-labelledby={`t-${it.id}`}>
      {cited && <span className="cited-badge">Source {citeN}</span>}
      <div className="meta">
        {it.org && <span className="org">{it.org}</span>}
        {it.type && <span className="org">{it.type}</span>}
        {it.period}
      </div>
      <div>
        <h3 id={`t-${it.id}`}>{it.title}</h3>
        <p className="summary">{it.summary}</p>
        {it.points && <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {it.image && <div className="thumb"><img src={it.image} alt="" loading="lazy" /></div>}
        {(it.links || it.tags) && (
          <div className="row">
            {it.links?.map((l) => (
              <a key={l.href} className="link" href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{l.label}</a>
            ))}
            {it.tags && <span>{it.tags.map((t) => <span key={t} className="tag">{t}</span>)}</span>}
          </div>
        )}
      </div>
    </article>
  )
}

export function SectionPage({ c, route, citations }) {
  const [active, setActive] = useState(null)
  const idx = categories.indexOf(c)
  const next = categories[(idx + 1) % categories.length]

  // Scroll to the routed item (or top) whenever the route changes.
  useEffect(() => {
    const el = route.item && document.getElementById(`item-${route.item}`)
    if (el) {
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      el.focus({ preventScroll: true })
    } else window.scrollTo({ top: 0 })
  }, [c.id, route.item, route.nonce])

  // Highlight the table-of-contents entry for the item in view.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id.slice(5))
    }, { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('.item').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [c.id])

  return (
    <div className="container">
      <a className="crumb" href="#/"><ArrowLeft size={14} aria-hidden="true" />All sections</a>
      <header className="sec-head">
        <div className="kicker">{c.kicker}</div>
        <h1>{c.title}</h1>
        <p className="dek">{c.dek}</p>
      </header>
      <Cover c={c} className="sec-hero" fit="meet" />
      <div className="sec-body">
        <nav className="toc" aria-label={`${c.navTitle} contents`}>
          <span className="label">In this section</span>
          <ol>
            {c.items.map((it) => (
              <li key={it.id}><a href={href(c.id, it.id)} className={active === it.id ? 'active' : ''}>{it.title}</a></li>
            ))}
          </ol>
        </nav>
        <div>
          {c.items.map((it) => (
            <Item key={it.id} it={it} cited={citations.includes(it.id)} citeN={citations.indexOf(it.id) + 1} pulseKey={route.item === it.id ? route.nonce : 0} />
          ))}
        </div>
      </div>
      <a className="next" href={href(next.id)}>
        <span className="label">Next section</span>
        <h3>{next.navTitle} <ArrowRight size={22} style={{ display: 'inline', verticalAlign: '-2px' }} aria-hidden="true" /></h3>
      </a>
    </div>
  )
}
