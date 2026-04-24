import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { app, BrowserWindow, ipcMain } from 'electron'
import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const isDev = process.env.NODE_ENV !== 'production'
const userData = app.getPath('userData')
const dbPath = path.join(userData, 'cart.sqlite')
const mediaDir = path.join(userData, 'media')

fs.mkdirSync(mediaDir, { recursive: true })

const db = new Database(dbPath)

const createTables = () => {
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
}

const getAllCards = () => db.prepare('SELECT * FROM cards ORDER BY created_at DESC').all()

const getDueCards = () => {
  const now = new Date().toISOString()
  return db.prepare('SELECT * FROM cards WHERE next_review IS NULL OR next_review <= ? ORDER BY next_review ASC').all(now)
}

const createCard = ({ text, imageBase64, sourceNote }) => {
  let imagePath = null
  if (imageBase64) {
    const filename = `img-${Date.now()}.png`
    imagePath = path.join(mediaDir, filename)
    const buffer = Buffer.from(imageBase64.replace(/^data:image\/\w+;base64,/, ''), 'base64')
    fs.writeFileSync(imagePath, buffer)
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

const translateText = async (query, langFrom = 'auto', langTo = 'en') => {
  const encoded = encodeURIComponent(query)
  const url = `https://api.mymemory.translated.net/get?q=${encoded}&langpair=${langFrom}|${langTo}`
  const res = await fetch(url)
  const data = await res.json()
  const translation = data.responseData?.translatedText || ''
  return { translation, raw: data }
}

const startApiServer = () => {
  const api = express()
  api.use(cors())
  api.use(express.json({ limit: '20mb' }))

  api.get('/api/cards', (req, res) => {
    const dueOnly = req.query.due === '1'
    res.json(dueOnly ? getDueCards() : getAllCards())
  })

  api.post('/api/cards', (req, res) => {
    const card = createCard(req.body)
    res.json(card)
  })

  api.post('/api/cards/:id/review', (req, res) => {
    const card = scheduleCardReview({ id: Number(req.params.id), correct: Boolean(req.body.correct) })
    if (!card) {
      return res.status(404).json({ error: 'Card not found' })
    }
    res.json(card)
  })

  api.post('/api/translate', async (req, res) => {
    try {
      const { text, sourceLang, targetLang } = req.body
      const result = await translateText(text, sourceLang || 'auto', targetLang || 'en')
      res.json(result)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  })

  api.post('/api/obsidian', (req, res) => {
    const { text, sourceNote } = req.body
    if (!text) {
      return res.status(400).json({ error: 'Text is required' })
    }
    const card = createCard({ text, sourceNote, imageBase64: null })
    res.json(card)
  })

  api.listen(3333, () => {
    console.log('Cart local API listening on http://localhost:3333')
  })
}

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      sandbox: false,
      webSecurity: false
    }
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../renderer/dist/index.html'))
  }
}

app.whenReady().then(() => {
  createTables()
  startApiServer()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
