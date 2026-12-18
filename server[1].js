const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const FILE = path.join(__dirname, 'data.json');
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));

// Allow the GitHub Pages site (or localhost) to call this API
app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.get('/api/state', (req, res) => {
  try {
    res.json(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  } catch {
    res.json({});
  }
});

app.put('/api/state', (req, res) => {
  const b = req.body;
  if (!b || typeof b !== 'object' || !b.settings) {
    return res.status(400).json({ error: 'Invalid state' });
  }
  fs.writeFileSync(FILE, JSON.stringify(b, null, 2));
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Study Focus API running on http://localhost:${PORT}`));
