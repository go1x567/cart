import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import os from 'os'
import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PORT = 3333

const dataDir = path.join(os.homedir(), '.cart')
const dbPath = path.join(dataDir, 'cart.sqlite')
const mediaDir = path.join(dataDir, 'media')

fs.mkdirSync(mediaDir, { recursive: true })

const db = new Database(dbPath)

db.prepare(`
  CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    image_path TEXT,
    source_note TEXT,
    created_at TEXT NOT NULL,
    review_count INTEGER DEFAULT 0,
    ease REAL DEFAULT 2.5,
    interval INTEGER DEFAULT 1,
    next_review TEXT,
    streak INTEGER DEFAULT 0
  )
`).run()

const getAllCards = () =>
  db.prepare('SELECT * FROM cards ORDER BY created_at DESC').all()

const getDueCards = () => {
  const now = new Date().toISOString()
  return db.prepare(
    'SELECT * FROM cards WHERE next_review IS NULL OR next_review <= ? ORDER BY next_review ASC'
  ).all(now)
}

const createCard = ({ text, imageBase64, sourceNote }) => {
  let imagePath = null
  if (imageBase64) {
    const filename = `img-${Date.now()}.png`
    const filepath = path.join(mediaDir, filename)
    const buffer = Buffer.from(
      imageBase64.replace(/^data:image\/\w+;base64,/, ''),
      'base64'
    )
    fs.writeFileSync(filepath, buffer)
    imagePath = filename
  }

  const now = new Date().toISOString()
  const result = db.prepare(
    'INSERT INTO cards (text, image_path, source_note, created_at, next_review) VALUES (?, ?, ?, ?, ?)'
  ).run(text, imagePath, sourceNote || null, now, now)
  return db.prepare('SELECT * FROM cards WHERE id = ?').get(result.lastInsertRowid)
}

const scheduleCardReview = ({ id, correct }) => {
  const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(id)
  if (!card) return null

  const ease = Math.max(1.3, card.ease + (correct ? 0.1 : -0.2))
  const interval = correct ? Math.max(1, Math.round(card.interval * ease)) : 1
  const streak = correct ? card.streak + 1 : 0
  const reviewCount = card.review_count + 1
  const nextReview = new Date(Date.now() + interval * 24 * 60 * 60 * 1000).toISOString()

  db.prepare(
    'UPDATE cards SET ease = ?, interval = ?, streak = ?, review_count = ?, next_review = ? WHERE id = ?'
  ).run(ease, interval, streak, reviewCount, nextReview, id)

  return db.prepare('SELECT * FROM cards WHERE id = ?').get(id)
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '20mb' }))

app.get('/api/cards', (req, res) => {
  const dueOnly = req.query.due === '1'
  res.json(dueOnly ? getDueCards() : getAllCards())
})

app.post('/api/cards', (req, res) => {
  res.json(createCard(req.body))
})

app.post('/api/cards/:id/review', (req, res) => {
  const card = scheduleCardReview({ id: Number(req.params.id), correct: Boolean(req.body.correct) })
  if (!card) return res.status(404).json({ error: 'Card not found' })
  res.json(card)
})

app.post('/api/translate', async (req, res) => {
  try {
    const { text, sourceLang, targetLang } = req.body
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang || 'auto'}|${targetLang || 'en'}`
    const result = await fetch(url)
    const data = await result.json()
    res.json({ translation: data.responseData?.translatedText || '' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/obsidian', (req, res) => {
  const { text, sourceNote } = req.body
  if (!text) return res.status(400).json({ error: 'Text is required' })
  res.json(createCard({ text, sourceNote, imageBase64: null }))
})

app.get('/api/media/:filename', (req, res) => {
  const filename = path.basename(req.params.filename)
  const filepath = path.join(mediaDir, filename)
  if (!fs.existsSync(filepath)) return res.status(404).send('Not found')
  res.sendFile(filepath)
})

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'renderer/dist')))
  app.get('*', (_, res) =>
    res.sendFile(path.join(__dirname, 'renderer/dist/index.html'))
  )
}

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Cart API: http://127.0.0.1:${PORT}`)
})
