import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, Scale, Sparkles, Target, TrendingUp, Users } from 'lucide-react'
import { categories, featuredCase, impact, itemIndex, jdPrompt, path, profile, starterQuestions } from '../content/portfolio.js'
import Art from './Art.jsx'

const href = (c, item) => `#/${c}${item ? `/${item}` : ''}`
const itemHref = (id) => { const it = itemIndex.get(id); return it ? href(it.categoryId, id) : '#/' }
const cat = (id) => categories.find((c) => c.id === id)
const stories = categories.filter((c) => !c.hidden)

export function Cover({ c, className = '', fit }) {
  return (
    <div className={className}>
      {c.image
        ? <img src={c.image} alt={c.imageAlt || ''} loading="lazy" />
        : <Art name={c.art} title={c.navTitle} fit={fit} />}
    </div>
  )
}

export function AskBar({ onAsk, id = 'ask-hero', placeholder = 'Ask anything about my work…', disabled, dark }) {
  const [q, setQ] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!q.trim() || disabled) return
    onAsk(q.trim())
    setQ('')
  }
  return (
    <form className={dark ? 'compose' : 'askline'} onSubmit={submit} role="search">
      {!dark && <Sparkles size={18} className="sp" aria-hidden="true" />}
      <label className="sr-only" htmlFor={id}>Ask a question about Som, or paste a job description</label>
      <input id={id} value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} maxLength={3000} autoComplete="off" />
      <button type="submit" disabled={disabled}>Ask</button>
    </form>
  )
}

export function Suggestions({ onAsk, onJd, className }) {
  return (
    <>
      {starterQuestions.slice(0, 2).map((q) => <button key={q} className={className} onClick={() => onAsk(q)}>{q}</button>)}
      <button className={`${className} jd`} onClick={onJd}>{jdPrompt}</button>
    </>
  )
}

function SectionHead({ id, label, title, accent, children }) {
  return (
    <div className="sh" id={id}>
      <div><span className="lbl">{label}</span><h2>{title} <span className="ser">{accent}</span></h2></div>
      {children && <p>{children}</p>}
    </div>
  )
}

function Bars({ before, after }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className="bars" ref={ref} aria-label={`Before ${before.t}, after ${after.t}`}>
      {[['Before', before], ['After', after]].map(([k, v]) => (
        <div key={k} className={`bar ${k === 'After' ? 'after' : ''}`}>
          <span>{k}</span><span className="track"><span className="fill" style={{ width: on ? `${v.v}%` : 0 }} /></span><span>{v.t}</span>
        </div>
      ))}
    </div>
  )
}

const ICONS = { target: Target, trending: TrendingUp, users: Users, heart: Heart, sparkles: Sparkles, scale: Scale }

export function FrontPage({ onAsk, onJd }) {
  const [lead, second, ...rest] = stories
  const writing = cat('thought-leadership').items.slice(0, 4)
  const edu = cat('education').items
  const recs = cat('testimonials').items.slice(0, 3)
  const skills = cat('skills').items

  return (
    <div className="wrap">
      {/* About me */}
      <section className="hero">
        <div>
          <span className="status"><i aria-hidden="true" />{profile.availability}</span>
          <h1>Som<br />Chakravarty<b>.</b></h1>
          <p className="role">Product leader who scaled a <b>$100M+ ARR</b> platform, led a 50+ person org, and now ships <span className="ser">production AI.</span></p>
          <p className="about">18 years across enterprise SaaS: designer, then product manager, then Director of Product at Planview. Trained in human-computer interaction at Carnegie Mellon. Based in Bengaluru.</p>
          <AskBar onAsk={onAsk} />
          <div className="chips" aria-label="Suggested questions"><Suggestions onAsk={onAsk} onJd={onJd} className="chip" /></div>
        </div>
        <div className="photo">
          <div className="frame"><img src={profile.headshot} alt={`Portrait of ${profile.name}`} /></div>
          <div className="badge"><span>18<small>years of<br />experience</small></span></div>
          <div className="card-tag"><b>{profile.role}</b>UX → Product → AI</div>
        </div>
      </section>

      {/* Path */}
      <SectionHead id="path" label="Experience" title="The" accent="path.">Eighteen years in one scan.</SectionHead>
      <section className="path">
        {path.map((r) => (
          <a key={r.role} className="row" href={itemHref(r.id)}>
            <span className="org">{r.org}</span><span className="prole">{r.role}</span><span className="what">{r.what}</span>
            <span className={`yr ${r.now ? 'now' : ''}`}>{r.years}</span>
          </a>
        ))}
      </section>

      {/* Impact */}
      <SectionHead id="impact" label="Impact" title="Results," accent="measured.">Before and after, from roles I owned. Each card links to the full story.</SectionHead>
      <section className="impact">
        {impact.map((m) => (
          <a key={m.label} className={`ic ${m.lead ? 'lead' : ''}`} href={itemHref(m.id)}>
            <span className="what">{m.label}</span>
            <div className="big">{m.value}<em>{m.unit}</em></div>
            {m.before && <Bars before={m.before} after={m.after} />}
            <span className="ctx">{m.context}</span>
            <span className="where">{m.where}</span>
          </a>
        ))}
      </section>

      {/* Stories (the blobs) */}
      <SectionHead id="work" label="Explore" title="Six" accent="stories.">Each section opens like an article. Start anywhere, or ask.</SectionHead>
      <section className="bento" aria-label="Sections">
        {[lead, second, ...rest].map((c, i) => (
          <a key={c.id} className={`story ${i === 0 ? 's-lead' : i === 1 ? 's-tall hot' : 's-3'}`} href={href(c.id)}>
            <div className="img">
              <Cover c={c} className="fill-cover" />
              <span className="idx">{String(i + 1).padStart(2, '0')} / {String(stories.length).padStart(2, '0')}</span>
              <span className="num">{c.stat.value}</span>
            </div>
            <div className="body">
              <span className="kick">{c.kicker}</span>
              <h3>{c.title}</h3>
              <p>{c.dek}</p>
              <div className="go"><span>{c.items.length} {c.items.length === 1 ? 'entry' : 'entries'}</span><span aria-hidden="true"><ArrowRight size={16} /></span></div>
            </div>
          </a>
        ))}
      </section>

      {/* Featured case study */}
      <SectionHead id="case" label="Featured case study" title="How I" accent="decide.">Context, problem, approach and decision, with real artifacts and outcomes.</SectionHead>
      <article className="case">
        <div className="case-head">
          <div><span className="lbl">{featuredCase.label}</span><h3>{featuredCase.title}</h3></div>
          <dl className="meta">{featuredCase.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <ol className="steps">
          {featuredCase.steps.map(([k, t, d], i) => (
            <li key={k} className="step"><span className="n">{String(i + 1).padStart(2, '0')} · {k}</span><h4>{t}</h4><p>{d}</p></li>
          ))}
        </ol>
        <div className="artifacts">
          {featuredCase.artifacts.map(([src, cap]) => (
            <figure key={src} className="art"><img src={src} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
        <div className="outcome">
          {featuredCase.outcomes.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
          <a className="btn btn-line" href={itemHref(featuredCase.id)}>Read the full case <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </article>

      {/* Skills with proof */}
      <SectionHead id="skills" label="How I lead" title="Skills, with" accent="proof.">Core product leadership skills, each tied to evidence rather than adjectives.</SectionHead>
      <section className="skills">
        {skills.map((s) => {
          const Icon = ICONS[s.icon] || Target
          const p = itemIndex.get(s.proof)
          return (
            <div key={s.id} className="sk">
              <span className="ico" aria-hidden="true"><Icon size={17} /></span>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <a className="src2" href={itemHref(s.proof)}>{p.org ? `${p.org}: ` : ''}{p.title.split(',')[0]} <ArrowRight size={13} aria-hidden="true" /></a>
            </div>
          )
        })}
      </section>

      {/* Testimonials */}
      <SectionHead id="testimonials" label="Testimonials" title="In their" accent="words.">From LinkedIn recommendations by people who managed or worked alongside me.</SectionHead>
      <section className="quotes">
        {recs.map((r) => (
          <figure key={r.id} className="q">
            <blockquote>{r.quote}</blockquote>
            <figcaption><b>{r.title}</b>{r.org}<small>{r.role}</small></figcaption>
          </figure>
        ))}
      </section>
      <a className="more-link" href={`${profile.linkedin}details/recommendations/`} target="_blank" rel="noreferrer">All recommendations on LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>

      {/* Writing + education */}
      <SectionHead id="writing" label="Thinking & education" title="Learning," accent="in public." />
      <section className="two">
        <div className="panelc"><h3>Writing</h3>
          {writing.map((w) => (
            <a key={w.id} className="read" href={itemHref(w.id)}><span className="d">{w.period || '2024'}</span><h4>{w.title}</h4><span className="t">{w.type === 'Whitepaper' ? 'Whitepaper' : w.tags?.[0]}</span></a>
          ))}
          <a className="read all" href={href('thought-leadership')}><span className="d" /><h4>All writing</h4><span className="t"><ArrowRight size={13} /></span></a>
        </div>
        <div className="panelc"><h3>Education</h3>
          {edu.map((e) => <a key={e.id} className="edu" href={itemHref(e.id)}><b>{e.title}</b><span>{e.org} · {e.period}</span></a>)}
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <div>
          <h2>Let’s <span className="ser">talk.</span></h2>
          <p className="sub">Hiring a {profile.targetRoles}? I’d love to hear about the role and the team.</p>
        </div>
        <div className="links2">
          <a href={`mailto:${profile.email}`}>{profile.email} <span>Email</span></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/somchakravarty <span>LinkedIn</span></a>
          {profile.resume
            ? <a href={profile.resume} download>Download résumé <span>PDF</span></a>
            : <a href={`mailto:${profile.email}?subject=R%C3%A9sum%C3%A9%20request`}>Request my résumé <span>By email</span></a>}
        </div>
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
  const proof = it.proof && itemIndex.get(it.proof)
  const hasMeta = it.org || it.type || it.period
  return (
    <article ref={ref} id={`item-${it.id}`} className={`item ${cited ? 'is-cited' : ''} ${hasMeta ? '' : 'nometa'}`} tabIndex={-1} aria-labelledby={`t-${it.id}`}>
      {cited && <span className="cited-badge">Source {citeN}</span>}
      {hasMeta && (
        <div className="meta">
          {it.org && <span className="org">{it.org}</span>}
          {it.type && <span className="org">{it.type}</span>}
          {it.period}
        </div>
      )}
      <div>
        <h3 id={`t-${it.id}`}>{it.title}</h3>
        {it.quote && <blockquote className="iq">{it.quote}</blockquote>}
        {it.quote && it.role && <p className="summary">{it.role}</p>}
        {it.summary && <p className="summary">{it.summary}</p>}
        {it.points && <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {it.image && <div className="thumb"><img src={it.image} alt="" loading="lazy" /></div>}
        {(it.links || it.tags || proof) && (
          <div className="row-links">
            {proof && <a className="link" href={itemHref(it.proof)}>Evidence: {proof.title}</a>}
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
  const idx = stories.indexOf(c)
  const next = stories[(idx + 1) % stories.length]

  useEffect(() => {
    const el = route.item && document.getElementById(`item-${route.item}`)
    if (el) {
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      el.focus({ preventScroll: true })
    } else window.scrollTo({ top: 0 })
  }, [c.id, route.item, route.nonce])

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id.slice(5))
    }, { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('.item').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [c.id])

  return (
    <div className="wrap">
      <a className="crumb" href="#/"><ArrowLeft size={14} aria-hidden="true" />Home</a>
      <header className="sec-head">
        <span className="lbl">{c.kicker}</span>
        <h1>{c.title}</h1>
        <p className="dek">{c.dek}</p>
      </header>
      {(c.image || c.art) && <Cover c={c} className="sec-hero" fit="meet" />}
      <div className="sec-body">
        {c.items.length > 1 && (
          <nav className="toc" aria-label={`${c.navTitle} contents`}>
            <span className="lbl">In this section</span>
            <ol>
              {c.items.map((it) => (
                <li key={it.id}><a href={href(c.id, it.id)} className={active === it.id ? 'active' : ''}>{it.title}</a></li>
              ))}
            </ol>
          </nav>
        )}
        <div className={c.items.length > 1 ? '' : 'solo'}>
          {c.items.map((it) => (
            <Item key={it.id} it={it} cited={citations.includes(it.id)} citeN={citations.indexOf(it.id) + 1} pulseKey={route.item === it.id ? route.nonce : 0} />
          ))}
        </div>
      </div>
      {next && (
        <a className="next" href={href(next.id)}>
          <span className="lbl">Next section</span>
          <h3>{next.navTitle} <ArrowRight size={22} aria-hidden="true" /></h3>
        </a>
      )}
    </div>
  )
}
