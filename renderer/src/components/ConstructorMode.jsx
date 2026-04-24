import { useEffect, useState } from 'react'
import { fetchCards } from '../api'

export default function ConstructorMode() {
  const [cards, setCards] = useState([])
  const [activeCard, setActiveCard] = useState(null)
  const [built, setBuilt] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => { fetchCards().then(setCards) }, [])

  const selectCard = (card) => { setActiveCard(card); setBuilt([]); setMessage('') }
  const toggleWord = (word) => setBuilt((prev) => [...prev, word])

  const handleCheck = () => {
    if (!activeCard) return
    const ok = built.join(' ').trim() === activeCard.text.trim()
    setMessage(ok ? 'correct' : 'wrong')
  }

  const availableWords = activeCard
    ? activeCard.text.split(/\s+/).sort(() => Math.random() - 0.5)
    : []

  return (
    <div>
      {/* Card selector */}
      <div className="scriptorium">
        <div className="scr-header">
          <h2 className="scr-title">Конструктор</h2>
          <p className="scr-sub">Выберите карточку и соберите предложение</p>
        </div>
        <div style={{ padding: '28px 30px' }}>
          <div className="ac-grid">
            {cards.map((card) => (
              <button
                key={card.id}
                className={`ac-chip ${activeCard?.id === card.id ? 'current' : ''}`}
                onClick={() => selectCard(card)}
                style={{ cursor: 'pointer', textAlign: 'center' }}
              >
                <div className="ac-text">{card.text.slice(0, 35)}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Constructor */}
      {activeCard && (
        <div className="scriptorium" style={{ marginTop: '40px' }}>
          <div className="scr-header">
            <h2 className="scr-title">Соберите</h2>
            <p className="scr-sub">{activeCard.text}</p>
          </div>

          <div className="scr-body">
            <div className="scr-col scr-col--compose">
              <div className="scr-field">
                <div className="scr-field-head">
                  <span className="scr-field-label">Ваше предложение</span>
                </div>
                <div
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    minHeight: '80px',
                    padding: '14px',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1rem',
                    color: '#d9c89a',
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                    lineHeight: 1.5
                  }}
                >
                  {built.length
                    ? built.join(' ')
                    : <span style={{ color: '#6b6760', fontStyle: 'italic' }}>Нажимайте на слова снизу...</span>}
                </div>
              </div>

              <div className="scr-field">
                <div className="scr-field-head">
                  <span className="scr-field-label">Доступные слова</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '14px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '0' }}>
                  {availableWords.map((word, i) => (
                    <button
                      key={`${word}-${i}`}
                      onClick={() => toggleWord(word)}
                      style={{
                        padding: '8px 14px',
                        background: '#1a1814',
                        border: '1px solid #2a2a2e',
                        color: '#d9c89a',
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.borderColor = '#c9a84c'
                        e.target.style.color = '#c9a84c'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.borderColor = '#2a2a2e'
                        e.target.style.color = '#d9c89a'
                      }}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="scr-col scr-col--preview">
              <div className="scr-preview-label">
                <span className="scr-preview-tick"></span>
                <span>СТАТУС</span>
                <span className="scr-preview-tick"></span>
              </div>
              <div className="scr-preview-card" style={{ minHeight: '200px', justifyContent: 'center' }}>
                {message === 'correct' && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.4rem', color: '#3d7a4e', marginBottom: '12px' }}>✓</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#a3d9b4' }}>Верно!</div>
                  </div>
                )}
                {message === 'wrong' && (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.4rem', color: '#7a3d3d', marginBottom: '12px' }}>✗</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#f4b8b8' }}>Попробуй снова</div>
                  </div>
                )}
                {!message && (
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: '#6b6760', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Ожидание проверки</div>
                )}
              </div>
            </div>
          </div>

          <div className="scr-footer">
            <button className="scr-submit" onClick={handleCheck}>
              <span>✦</span>
              <span>Проверить</span>
            </button>
            <button
              onClick={() => { setBuilt([]); setMessage('') }}
              style={{
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
                padding: '12px 20px',
                fontFamily: "'Playfair Display', serif",
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#c9a84c'
                e.target.style.color = '#c9a84c'
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#2a2a2e'
                e.target.style.color = '#6b6760'
              }}
            >
              Сбросить
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
