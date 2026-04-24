import { useState } from 'react'
import { translateText } from '../api'

export default function TranslatorMode() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [sourceLang, setSourceLang] = useState('auto')
  const [targetLang, setTargetLang] = useState('en')

  const handleTranslate = async () => {
    if (!text.trim()) return
    const data = await translateText(text, sourceLang, targetLang)
    setResult(data.translation || 'Перевод не найден')
  }

  return (
    <div className="scriptorium">
      <div className="scr-header">
        <h2 className="scr-title">Переводчик</h2>
        <p className="scr-sub">Переведите текст на нужный язык</p>
      </div>

      <div className="scr-body">
        <div className="scr-col scr-col--compose">
          <div className="scr-field">
            <div className="scr-field-head">
              <span className="scr-field-num">1</span>
              <span className="scr-field-label">Исходный текст</span>
              <span className="scr-field-counter"><span className="counter-num">{text.length}</span></span>
            </div>
            <textarea
              className="scr-textarea"
              rows="6"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Введите текст для перевода..."
              style={{ padding: '14px 16px', background: 'var(--bg)', border: '1px solid var(--border)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="scr-field">
              <div className="scr-field-head" style={{ marginBottom: '10px' }}>
                <span className="scr-field-label">С языка</span>
              </div>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: '#d9c89a', padding: '10px 12px', fontFamily: "'Playfair Display', serif", fontSize: '0.9rem' }}
              >
                <option value="auto">Авто</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </div>

            <div className="scr-field">
              <div className="scr-field-head" style={{ marginBottom: '10px' }}>
                <span className="scr-field-label">На язык</span>
              </div>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: '#d9c89a', padding: '10px 12px', fontFamily: "'Playfair Display', serif", fontSize: '0.9rem' }}
              >
                <option value="en">English</option>
                <option value="ru">Русский</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>
        </div>

        <div className="scr-col scr-col--preview">
          <div className="scr-preview-label">
            <span className="scr-preview-tick"></span>
            <span>ПЕРЕВОД</span>
            <span className="scr-preview-tick"></span>
          </div>
          <div className="scr-preview-card" style={{ minHeight: 'auto', padding: '20px' }}>
            <div className="scr-pc-text" style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
              {result || <span style={{ color: '#6b6760', fontStyle: 'italic' }}>Результат</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="scr-footer">
        <button className="scr-submit" onClick={handleTranslate}>
          <span>✦</span>
          <span>Перевести</span>
        </button>
      </div>
    </div>
  )
}
