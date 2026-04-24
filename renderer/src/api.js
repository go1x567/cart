const API_BASE = '/api'

export const fetchCards = async (dueOnly = false) => {
  const res = await fetch(`${API_BASE}/cards${dueOnly ? '?due=1' : ''}`)
  return res.json()
}

export const createCard = async ({ text, imageBase64, sourceNote }) => {
  const res = await fetch(`${API_BASE}/cards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, imageBase64, sourceNote })
  })
  return res.json()
}

export const reviewCard = async (id, correct) => {
  const res = await fetch(`${API_BASE}/cards/${id}/review`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correct })
  })
  return res.json()
}

export const translateText = async (text, sourceLang = 'auto', targetLang = 'en') => {
  const res = await fetch(`${API_BASE}/translate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sourceLang, targetLang })
  })
  return res.json()
}
