/**
 * Alexandria Backend – Node.js/Express
 * Servira katalog za Alexandria app: teme, jezici, fontovi, Swift, sigurnosne zakrpe, updateovi (VPN, Security Agent, Dev Tools, itd.)
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3848;
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(cors());
app.use(express.json());
app.use('/downloads', express.static(path.join(PUBLIC_DIR, 'downloads')));

function loadJson(filename, defaultValue = []) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : (data.items ?? defaultValue);
    }
  } catch (e) {
    console.warn(`[catalog] ${filename}: ${e.message}`);
  }
  return defaultValue;
}

function loadJsonObject(filename, defaultValue = {}) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn(`[catalog] ${filename}: ${e.message}`);
  }
  return defaultValue;
}

/**
 * GET /api/alexandria/catalog
 * Jedan endpoint – sve kategorije za Alexandria (teme, jezici, fontovi, Swift, zakrpe, updateovi ugrađenih appova).
 */
function absoluteUrl(baseUrl, url) {
  if (!url || typeof url !== 'string') return url;
  return url.startsWith('http') ? url : baseUrl.replace(/\/$/, '') + (url.startsWith('/') ? url : '/' + url);
}

app.get('/api/alexandria/catalog', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  let themes = loadJson('themes.json');
  themes = themes.map(t => ({
    ...t,
    downloadURL: absoluteUrl(baseUrl, t.downloadURL),
    previewImageURL: absoluteUrl(baseUrl, t.previewImageURL),
    previewVideoURL: absoluteUrl(baseUrl, t.previewVideoURL),
  }));

  const languages = loadJson('languages.json');
  const plugins = loadJson('plugins.json');
  const fonts = loadJson('fonts.json');
  const swift = loadJsonObject('swift.json', { version: '1.0', libraries: [] });
  const securityPatches = loadJson('securityPatches.json');
  const appUpdates = loadJson('appUpdates.json');

  const catalog = {
    themes,
    languages,
    plugins,
    fonts,
    swift,
    securityPatches,
    appUpdates,
    message: null,
  };

  res.json(catalog);
});

/**
 * Zdravstvena provjera (Render i monitoring)
 */
app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'alexandria-backend' });
});

/**
 * Korijenski route – info za ljudski pregled i Render
 */
app.get('/', (req, res) => {
  const base = `${req.protocol}://${req.get('host')}`;
  res.json({
    service: 'alexandria-backend',
    version: '1.0.0',
    endpoints: {
      catalog: `${base}/api/alexandria/catalog`,
      health: `${base}/health`,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Alexandria Backend: port ${PORT}`);
  console.log(`  GET /api/alexandria/catalog`);
  console.log(`  GET /health`);
});
