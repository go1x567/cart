import { useState } from 'react'
import CardMode from './components/CardMode'
import TranslatorMode from './components/TranslatorMode'
import ConstructorMode from './components/ConstructorMode'

const modes = [
  { key: 'cards', label: 'Карточки' },
  { key: 'translator', label: 'Переводчик' },
  { key: 'constructor', label: 'Конструктор' }
]

export default function App() {
  const [mode, setMode] = useState('cards')

  const today = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }).toUpperCase()

  return (
    <>
      {/* Roman columns */}
      <div className="side-col side-col--left" aria-hidden="true">
        <div className="column-svg">
          <svg viewBox="0 0 60 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="colGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#0f0e0b"/>
                <stop offset="0.2" stopColor="#201d18"/>
                <stop offset="0.5" stopColor="#2d2a24"/>
                <stop offset="0.8" stopColor="#201d18"/>
                <stop offset="1" stopColor="#0f0e0b"/>
              </linearGradient>
              <linearGradient id="capGrad" x1="0" x2="1">
                <stop offset="0" stopColor="#1a1814"/>
                <stop offset="0.5" stopColor="#3a3630"/>
                <stop offset="1" stopColor="#1a1814"/>
              </linearGradient>
              <pattern id="flute" x="0" y="0" width="8" height="40" patternUnits="userSpaceOnUse">
                <line x1="4" y1="0" x2="4" y2="40" stroke="#000" strokeOpacity="0.4" strokeWidth="0.5"/>
                <line x1="4" y1="0" x2="4" y2="40" stroke="#c9a84c" strokeOpacity="0.08" strokeWidth="0.5" transform="translate(1,0)"/>
              </pattern>
            </defs>
            <rect x="4" y="0" width="52" height="6" fill="url(#capGrad)" stroke="#c9a84c" strokeOpacity="0.3" strokeWidth="0.5"/>
            <rect x="6" y="6" width="48" height="4" fill="#241f19"/>
            <path d="M 8 10 Q 14 16, 10 22 L 50 22 Q 46 16, 52 10 Z" fill="url(#capGrad)" stroke="#c9a84c" strokeOpacity="0.25" strokeWidth="0.5"/>
            <circle cx="16" cy="16" r="2" fill="none" stroke="#c9a84c" strokeOpacity="0.35" strokeWidth="0.5"/>
            <circle cx="44" cy="16" r="2" fill="none" stroke="#c9a84c" strokeOpacity="0.35" strokeWidth="0.5"/>
            <line x1="24" y1="12" x2="36" y2="12" stroke="#c9a84c" strokeOpacity="0.2" strokeWidth="0.4"/>
            <line x1="20" y1="18" x2="40" y2="18" stroke="#c9a84c" strokeOpacity="0.2" strokeWidth="0.4"/>
            <line x1="10" y1="24" x2="50" y2="24" stroke="#c9a84c" strokeOpacity="0.4" strokeWidth="0.4"/>
            <line x1="10" y1="26" x2="50" y2="26" stroke="#000" strokeOpacity="0.5" strokeWidth="0.4"/>
            <rect x="10" y="28" width="40" height="944" fill="url(#colGrad)"/>
            <rect x="10" y="28" width="40" height="944" fill="url(#flute)" opacity="0.6"/>
            <rect x="26" y="28" width="1" height="944" fill="#c9a84c" opacity="0.08"/>
            <rect x="33" y="28" width="1" height="944" fill="#c9a84c" opacity="0.06"/>
            <line x1="10" y1="972" x2="50" y2="972" stroke="#000" strokeOpacity="0.5" strokeWidth="0.4"/>
            <line x1="10" y1="974" x2="50" y2="974" stroke="#c9a84c" strokeOpacity="0.4" strokeWidth="0.4"/>
            <path d="M 8 978 Q 14 984, 10 990 L 50 990 Q 46 984, 52 978 Z" fill="url(#capGrad)" stroke="#c9a84c" strokeOpacity="0.25" strokeWidth="0.5"/>
            <rect x="6" y="990" width="48" height="4" fill="#241f19"/>
            <rect x="4" y="994" width="52" height="6" fill="url(#capGrad)" stroke="#c9a84c" strokeOpacity="0.3" strokeWidth="0.5"/>
          </svg>
        </div>
        <span className="side-text">CART · CARTES · CARDS · EDITIO I</span>
      </div>

      <div className="side-col side-col--right" aria-hidden="true">
        <div className="column-svg">
          <svg viewBox="0 0 60 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="colGrad2" x1="0" x2="1">
                <stop offset="0" stopColor="#0f0e0b"/>
                <stop offset="0.2" stopColor="#201d18"/>
                <stop offset="0.5" stopColor="#2d2a24"/>
                <stop offset="0.8" stopColor="#201d18"/>
                <stop offset="1" stopColor="#0f0e0b"/>
              </linearGradient>
              <linearGradient id="capGrad2" x1="0" x2="1">
                <stop offset="0" stopColor="#1a1814"/>
                <stop offset="0.5" stopColor="#3a3630"/>
                <stop offset="1" stopColor="#1a1814"/>
              </linearGradient>
              <pattern id="flute2" x="0" y="0" width="8" height="40" patternUnits="userSpaceOnUse">
                <line x1="4" y1="0" x2="4" y2="40" stroke="#000" strokeOpacity="0.4" strokeWidth="0.5"/>
                <line x1="4" y1="0" x2="4" y2="40" stroke="#c9a84c" strokeOpacity="0.08" strokeWidth="0.5" transform="translate(1,0)"/>
              </pattern>
            </defs>
            <rect x="4" y="0" width="52" height="6" fill="url(#capGrad2)" stroke="#c9a84c" strokeOpacity="0.3" strokeWidth="0.5"/>
            <rect x="6" y="6" width="48" height="4" fill="#241f19"/>
            <path d="M 8 10 Q 14 16, 10 22 L 50 22 Q 46 16, 52 10 Z" fill="url(#capGrad2)" stroke="#c9a84c" strokeOpacity="0.25" strokeWidth="0.5"/>
            <circle cx="16" cy="16" r="2" fill="none" stroke="#c9a84c" strokeOpacity="0.35" strokeWidth="0.5"/>
            <circle cx="44" cy="16" r="2" fill="none" stroke="#c9a84c" strokeOpacity="0.35" strokeWidth="0.5"/>
            <line x1="24" y1="12" x2="36" y2="12" stroke="#c9a84c" strokeOpacity="0.2" strokeWidth="0.4"/>
            <line x1="20" y1="18" x2="40" y2="18" stroke="#c9a84c" strokeOpacity="0.2" strokeWidth="0.4"/>
            <line x1="10" y1="24" x2="50" y2="24" stroke="#c9a84c" strokeOpacity="0.4" strokeWidth="0.4"/>
            <line x1="10" y1="26" x2="50" y2="26" stroke="#000" strokeOpacity="0.5" strokeWidth="0.4"/>
            <rect x="10" y="28" width="40" height="944" fill="url(#colGrad2)"/>
            <rect x="10" y="28" width="40" height="944" fill="url(#flute2)" opacity="0.6"/>
            <rect x="26" y="28" width="1" height="944" fill="#c9a84c" opacity="0.08"/>
            <rect x="33" y="28" width="1" height="944" fill="#c9a84c" opacity="0.06"/>
            <line x1="10" y1="972" x2="50" y2="972" stroke="#000" strokeOpacity="0.5" strokeWidth="0.4"/>
            <line x1="10" y1="974" x2="50" y2="974" stroke="#c9a84c" strokeOpacity="0.4" strokeWidth="0.4"/>
            <path d="M 8 978 Q 14 984, 10 990 L 50 990 Q 46 984, 52 978 Z" fill="url(#capGrad2)" stroke="#c9a84c" strokeOpacity="0.25" strokeWidth="0.5"/>
            <rect x="6" y="990" width="48" height="4" fill="#241f19"/>
            <rect x="4" y="994" width="52" height="6" fill="url(#capGrad2)" stroke="#c9a84c" strokeOpacity="0.3" strokeWidth="0.5"/>
          </svg>
        </div>
        <span className="side-text">ANNO · MMXXVI · PAGINA I</span>
      </div>

      {/* Masthead */}
      <header className="masthead">
        <div className="masthead-rule masthead-rule--top">
          <div className="rule-line"></div>
          <span className="rule-ornament">✦ ❦ ✦</span>
          <div className="rule-line"></div>
        </div>
        <h1 className="masthead-title">CART</h1>
        <div className="masthead-sub">
          <span>{today}</span>
          <span className="sep">·</span>
          <span>SYSTEMA INTERVALLICAE REPETITIONIS</span>
          <span className="sep">·</span>
          <span>№ I</span>
        </div>
        <div className="masthead-rule masthead-rule--bot">
          <div className="rule-double"></div>
        </div>
      </header>

      <main className="container">
        <nav className="navbar">
          {modes.map((item) => (
            <button
              key={item.key}
              className={`nav-button ${mode === item.key ? 'active' : ''}`}
              onClick={() => setMode(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {mode === 'cards' && <CardMode />}
        {mode === 'translator' && <TranslatorMode />}
        {mode === 'constructor' && <ConstructorMode />}
      </main>
    </>
  )
}
