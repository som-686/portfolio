// Editorial cover illustrations for sections without a photograph.
// Drawn with theme tokens so they adapt to light and dark mode.
const ink = 'var(--ink)'
const a1 = 'var(--a1)'
const a2 = 'var(--a2)'
const soft = 'var(--a2-soft)'
const bg = 'var(--paper-2)'
const line = { fill: 'none', stroke: ink, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

function Growth() {
  // A rising staircase of blocks (career steps) with a trend line breaking out into a network (AI).
  const steps = [[60, 300], [140, 260], [220, 215], [300, 170], [380, 130]]
  return (
    <>
      <rect width="600" height="400" fill={bg} />
      <circle cx="470" cy="110" r="150" fill={soft} />
      {[...Array(9)].map((_, i) => <line key={i} x1="40" x2="560" y1={80 + i * 32} y2={80 + i * 32} stroke="var(--line)" strokeWidth="1" />)}
      {steps.map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="62" height={370 - y} fill={i === 4 ? a1 : 'var(--card)'} stroke={ink} strokeWidth="1.6" />
          <line x1={x + 12} x2={x + 50} y1={y + 18} y2={y + 18} stroke={i === 4 ? 'var(--on-a1)' : ink} strokeWidth="1.2" opacity=".5" />
          <text x={x + 31} y={388} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-3)">{['2007', '2013', '2015', '2021', '2024'][i]}</text>
        </g>
      ))}
      <path d="M70 290 L170 250 L250 205 L330 160 L410 120 L470 92" {...line} stroke={a2} strokeWidth="2.4" />
      {[[470, 92], [520, 60], [540, 120], [500, 150], [560, 88]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 0 ? 7 : 5} fill={i === 0 ? a2 : 'var(--card)'} stroke={a2} strokeWidth="2" />)}
      <path d="M470 92 L520 60 M470 92 L540 120 M470 92 L500 150 M520 60 L560 88 M540 120 L560 88" fill="none" stroke={a2} strokeWidth="1.4" />
      <line x1="40" x2="560" y1="370" y2="370" stroke={ink} strokeWidth="1.6" />
    </>
  )
}

function Study() {
  // An open book whose pages become an interface wireframe: engineering → HCI.
  return (
    <>
      <rect width="600" height="400" fill={bg} />
      <circle cx="150" cy="120" r="120" fill={soft} />
      <path d="M300 120 C250 96 170 92 110 108 L110 318 C170 302 250 306 300 330 Z" fill="var(--card)" {...line} />
      <path d="M300 120 C350 96 430 92 490 108 L490 318 C430 302 350 306 300 330 Z" fill="var(--card)" {...line} />
      <line x1="300" y1="120" x2="300" y2="330" stroke={ink} strokeWidth="1.6" />
      {/* left page: gear + engineering lines */}
      <circle cx="190" cy="190" r="34" {...line} />
      <circle cx="190" cy="190" r="10" fill={a2} />
      {[...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={190 + Math.cos(a) * 34} y1={190 + Math.sin(a) * 34} x2={190 + Math.cos(a) * 44} y2={190 + Math.sin(a) * 44} stroke={ink} strokeWidth="5" strokeLinecap="round" /> })}
      <path d="M140 262 H250 M140 280 H230" {...line} opacity=".55" />
      {/* right page: interface wireframe */}
      <rect x="338" y="148" width="118" height="78" rx="6" {...line} />
      <rect x="350" y="160" width="40" height="8" rx="4" fill={a1} />
      <path d="M350 182 H440 M350 196 H420" {...line} opacity=".55" />
      <circle cx="430" cy="212" r="7" fill={a2} />
      <path d="M338 252 H456 M338 270 H420" {...line} opacity=".55" />
      {/* cap */}
      <path d="M300 54 L370 80 L300 106 L230 80 Z" fill={a1} />
      <path d="M262 92 V112 C262 122 338 122 338 112 V92" fill="none" stroke={a1} strokeWidth="2" />
      <path d="M370 80 V112" stroke={a2} strokeWidth="2" /><circle cx="370" cy="116" r="5" fill={a2} />
    </>
  )
}

function Compass() {
  // A compass rose over a map grid: direction and judgement (the Skills section).
  return (
    <>
      <rect width="600" height="400" fill={bg} />
      {[...Array(13)].map((_, i) => <line key={`v${i}`} x1={60 + i * 40} x2={60 + i * 40} y1="30" y2="370" stroke="var(--line)" />)}
      {[...Array(9)].map((_, i) => <line key={`h${i}`} y1={40 + i * 40} y2={40 + i * 40} x1="30" x2="570" stroke="var(--line)" />)}
      <path d="M80 320 C160 250 200 300 260 240 S380 170 450 120 S530 90 540 70" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" />
      <circle cx="80" cy="320" r="7" fill={a2} />
      <circle cx="300" cy="200" r="118" fill="var(--card)" {...line} />
      <circle cx="300" cy="200" r="96" fill="none" stroke={ink} strokeWidth="1" opacity=".4" />
      {[...Array(24)].map((_, i) => { const a = (i * Math.PI) / 12; const r2 = i % 6 === 0 ? 104 : 110; return <line key={i} x1={300 + Math.cos(a) * 118} y1={200 + Math.sin(a) * 118} x2={300 + Math.cos(a) * r2} y2={200 + Math.sin(a) * r2} stroke={ink} strokeWidth="1.4" /> })}
      <path d="M300 112 L318 200 L300 288 L282 200 Z" fill="var(--paper-2)" stroke={ink} strokeWidth="1.4" />
      <path d="M300 112 L318 200 L282 200 Z" fill={a1} />
      <path d="M212 200 L300 186 L388 200 L300 214 Z" fill="none" stroke={ink} strokeWidth="1.2" opacity=".6" />
      <circle cx="300" cy="200" r="7" fill={a2} />
      <text x="300" y="80" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontSize="20" fill={ink}>N</text>
      <path d="M540 70 l-14 2 m14 -2 l-4 13" stroke={a2} strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

const ART = { growth: Growth, study: Study, compass: Compass }

export default function Art({ name, title, fit = 'slice' }) {
  const Comp = ART[name] || Compass
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio={`xMidYMid ${fit}`} role="img" aria-label={title}>
      <Comp />
    </svg>
  )
}
