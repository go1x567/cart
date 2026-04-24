import { useEffect, useRef, useState } from 'react'
import { fetchCards, createCard, reviewCard } from '../api'

export default function CardMode() {
  const [cards, setCards] = useState([])
  const [text, setText] = useState('')
  const [sourceNote, setSourceNote] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [message, setMessage] = useState('')
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef()

  const loadCards = async () => { setCards(await fetchCards()) }
  useEffect(() => { loadCards() }, [])

  const readFile = (file) =>
    new Promise((res, rej) => {
      const r = new FileReader()
      r.onload = () => res(r.result)
      r.onerror = rej
      r.readAsDataURL(file)
    })

  const setImage = (file) => {
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const clearImage = () => {
    setImageFile(null)
    setImagePreview(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) setImage(file)
  }

  const handleCreate = async () => {
    if (!text.trim()) { setMessage('Текст обязателен'); return }
    const imageBase64 = imageFile ? await readFile(imageFile) : null
    await createCard({ text, imageBase64, sourceNote })
    setText(''); clearImage(); setSourceNote('')
    setMessage('Карточка создана')
    loadCards()
  }

  const handleReview = async (cardId, correct) => {
    await reviewCard(cardId, correct)
    loadCards()
  }

  const firstChar = text.trim()[0]?.toUpperCase() || 'A'

  return (
    <div>
      {/* Create form */}
      <div className="scriptorium">
        <div className="scr-header">
          <h2 className="scr-title">Новая Карточка</h2>
          <p className="scr-sub">Введите текст, источник и изображение</p>
          {message && <span style={{ position: 'absolute', top: '18px', right: '28px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.68rem', letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase' }}>{message}</span>}
        </div>

        <div className="scr-body">
          <div className="scr-col scr-col--compose">
            <div className="scr-field">
              <div className="scr-field-head">
                <span className="scr-field-num">1</span>
                <span className="scr-field-label">Текст карточки</span>
                <span className="scr-field-counter"><span className="counter-num">{text.length}</span> сим</span>
              </div>
              <div className="scr-textarea-wrap">
                <div className="scr-drop-cap">{firstChar}</div>
                <textarea
                  className="scr-textarea"
                  rows="5"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onFocus={(e) => e.target.parentElement.classList.add('focused')}
                  onBlur={(e) => e.target.parentElement.classList.remove('focused')}
                  placeholder="Начните вводить текст..."
                />
              </div>
            </div>

            <div className="scr-field">
              <div className="scr-field-head">
                <span className="scr-field-num">2</span>
                <span className="scr-field-label">Источник (опционально)</span>
              </div>
              <div className="scr-source">
                <span className="scr-source-glyph">⌘</span>
                <input
                  className="scr-source-input"
                  value={sourceNote}
                  onChange={(e) => setSourceNote(e.target.value)}
                  onFocus={(e) => e.target.parentElement.classList.add('focused')}
                  onBlur={(e) => e.target.parentElement.classList.remove('focused')}
                  placeholder="vault://path/to/note"
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="scr-col scr-col--preview">
            <div className="scr-preview-label">
              <span className="scr-preview-tick"></span>
              <span>ПРЕВЬЮ</span>
              <span className="scr-preview-tick"></span>
            </div>
            <div className="scr-preview-card">
              <div style={{ position: 'absolute', top: '8px', left: '10px', fontFamily: "'Playfair Display', serif", fontSize: '0.65rem', color: '#8a7530', opacity: 0.8 }}>✦</div>
              <div style={{ position: 'absolute', top: '8px', right: '10px', fontFamily: "'Playfair Display', serif", fontSize: '0.65rem', color: '#8a7530', opacity: 0.8 }}>✦</div>
              {imagePreview && (
                <img src={imagePreview} alt="preview" style={{ width: '100%', height: '80px', objectFit: 'cover', border: '1px solid #8a7530', marginBottom: '12px', filter: 'sepia(0.15) contrast(0.95)' }} />
              )}
              <div className="scr-pc-text" style={{ fontSize: text.length < 30 ? '1.8rem' : '1rem' }}>
                {text || <span style={{ color: '#6b6760', fontStyle: 'italic' }}>Текст карточки</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Image upload */}
        <div style={{ padding: '0 30px 28px', borderTop: '1px solid var(--border)' }}>
          <div className="scr-field">
            <div className="scr-field-head">
              <span className="scr-field-num">3</span>
              <span className="scr-field-label">Изображение (опционально)</span>
            </div>
            <div
              className={`scr-drop ${dragging ? 'over' : ''} ${imagePreview ? 'filled' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => !imagePreview && fileRef.current?.click()}
            >
              {imagePreview ? (
                <>
                  <img src={imagePreview} alt="preview" className="scr-drop-img" />
                  <div className="scr-drop-actions">
                    <button className="scr-drop-action" onClick={(e) => { e.stopPropagation(); fileRef.current?.click() }}>Заменить</button>
                    <button className="scr-drop-action scr-drop-action--danger" onClick={(e) => { e.stopPropagation(); clearImage() }}>Удалить</button>
                  </div>
                </>
              ) : (
                <div className="scr-drop-empty">
                  <div className="scr-drop-icon">▲</div>
                  <div className="scr-drop-title">Перетащите изображение</div>
                  <div className="scr-drop-sub">или нажмите для выбора</div>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => setImage(e.target.files?.[0])}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="scr-footer">
          <button className="scr-submit" onClick={handleCreate}>
            <span>✦</span>
            <span>Создать карточку</span>
          </button>
        </div>
      </div>

      {/* Cards list */}
      <div className="all-cards">
        <div className="ac-head">
          <span>Все карточки</span>
          <span className="count">{cards.length}</span>
        </div>
        {cards.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#6b6760', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Карточек ещё нет
          </div>
        )}
        <div className="ac-grid">
          {cards.map((card) => (
            <div className="ac-chip" key={card.id}>
              <div className="ac-text">{card.text}</div>
              <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #2a2a2e', display: 'flex', gap: '6px', fontSize: '0.7rem' }}>
                <button className="btn-success" style={{ flex: 1, padding: '6px' }} onClick={() => handleReview(card.id, true)}>Знаю</button>
                <button className="btn-danger" style={{ flex: 1, padding: '6px' }} onClick={() => handleReview(card.id, false)}>Не</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
