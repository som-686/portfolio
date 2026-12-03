import { useEffect, useState } from 'react'

// Hash routes: #/            → front page
//              #/<category>  → section page
//              #/<category>/<item> → section page scrolled to an item
function parse() {
  const [category = null, item = null] = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return { category, item }
}

let nonce = 0
export function navigate(path, { cite = false } = {}) {
  nonce += 1
  window.__citeNav = cite
  const next = `#/${path}`.replace(/\/+$/, '') || '#/'
  if (window.location.hash === next) window.dispatchEvent(new HashChangeEvent('hashchange'))
  else window.location.hash = next
}

export function useRoute() {
  const [route, setRoute] = useState(() => ({ ...parse(), nonce, cite: false }))
  useEffect(() => {
    const on = () => {
      setRoute({ ...parse(), nonce, cite: !!window.__citeNav })
      window.__citeNav = false
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
