import { categories, itemIndex } from '../content/portfolio.js'

// Splits a (possibly still streaming) answer into text and citation parts.
// Unknown ids are dropped; a half-written "[abc" at the end is hidden until complete.
export function parseAnswer(raw) {
  const text = raw.replace(/\[[^\]]*$/, '')
  const parts = []
  const citations = []
  const re = /\[([a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*)\]/gi
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) })
    for (const id of m[1].split(',').map((s) => s.trim().toLowerCase())) {
      if (!itemIndex.has(id)) continue
      if (!citations.includes(id)) citations.push(id)
      parts.push({ type: 'cite', id, n: citations.indexOf(id) + 1 })
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
  // tidy spaces left before punctuation where markers were removed
  for (const p of parts) if (p.type === 'text') p.value = p.value.replace(/\s+([.,;:])/g, '$1')
  return { parts, citations }
}

// Offline fallback: rank items by word overlap with the question.
const STOP = new Set('a an the of to in on at for and or is are was were did does do has have he his him som what which who where when how about me tell with from that this it'.split(' '))
const words = (s) => s.toLowerCase().match(/[a-z0-9$%+]+/g)?.filter((w) => w.length > 1 && !STOP.has(w)) || []

export function localSearch(question, limit = 3) {
  const q = words(question)
  if (!q.length) return []
  const scored = []
  for (const c of categories) {
    for (const it of c.items) {
      const hay = words([c.navTitle, it.title, it.org, it.type, it.summary, ...(it.points || []), ...(it.tags || [])].join(' '))
      const set = new Set(hay)
      let score = 0
      for (const w of q) if (set.has(w)) score += words(it.title).includes(w) ? 3 : 1
      if (score) scored.push({ id: it.id, score })
    }
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.id)
}

export async function streamAnswer(messages, onText, signal) {
  const res = await fetch('/api/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  })
  if (!res.ok || !res.body) {
    let msg = `Request failed (${res.status})`
    try { msg = (await res.json()).error || msg } catch { /* not json */ }
    const err = new Error(msg)
    err.status = res.status
    throw err
  }
  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let full = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    full += dec.decode(value, { stream: true })
    onText(full)
  }
  return full
}
