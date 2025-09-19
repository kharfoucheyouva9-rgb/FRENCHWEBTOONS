const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { nanoid } = require('nanoid');
const { Low, JSONFile } = require('lowdb');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*'}));
app.use(express.json());
const UPLOAD_DIR = path.join(__dirname, 'uploads');
app.use('/uploads', express.static(UPLOAD_DIR));

// LowDB setup (simple JSON storage for MVP)
const dbFile = path.join(__dirname, 'data', 'db.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter);

async function initDb() {
  await db.read();
  db.data ||= { works: [] };
  await db.write();
}
initDb();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1e9) + ext);
  }
});
const upload = multer({ storage });

// Routes
app.get('/api/works', async (req, res) => {
  await db.read();
  res.json(db.data.works);
});

app.get('/api/works/:id', async (req, res) => {
  await db.read();
  const w = db.data.works.find(x => x.id === req.params.id);
  if (!w) return res.status(404).json({ error: 'Not found' });
  res.json(w);
});

app.post('/api/works', async (req, res) => {
  const { title, author, synopsis, tags } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'title and author required' });
  await db.read();
  const newWork = { id: nanoid(8), title, author, synopsis: synopsis||'', tags: tags||[], episodes: [], createdAt: new Date().toISOString() };
  db.data.works.push(newWork);
  await db.write();
  res.json(newWork);
});

// Upload one image (one "episode" as a single long-strip). Accepts field 'image' and body { workId, title }
app.post('/api/upload', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'image required' });
  const { workId, title } = req.body;
  await db.read();
  const work = db.data.works.find(x => x.id === workId);
  if (!work) return res.status(400).json({ error: 'workId invalid' });
  const episode = { id: nanoid(8), title: title||'Episode', file: '/uploads/' + path.basename(req.file.path), createdAt: new Date().toISOString(), views:0, likes:0 };
  work.episodes.push(episode);
  await db.write();
  res.json(episode);
});

// Simple like endpoint
app.post('/api/episodes/:id/like', async (req, res) => {
  await db.read();
  for (const w of db.data.works) {
    const ep = w.episodes.find(e => e.id === req.params.id);
    if (ep) { ep.likes = (ep.likes||0)+1; await db.write(); return res.json(ep); }
  }
  res.status(404).json({ error: 'episode not found' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Backend listening on', PORT));
