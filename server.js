const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { SUPPORTED_LANGUAGES, buildDoubtResponse, evaluateSpeakPractice } = require('./tutorEngine');

const PORT = parseInt(process.env.PORT || '3000', 10);
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const DEFAULT_SESSIONS = [
  {
    id: 'seed-1',
    username: 'demo_student',
    source: 'Synced from Alexa (Study Desk)',
    language: 'hinglish',
    query: '1/x ka derivative step by step batao',
    topic: 'Calculus · Differentiation',
    title: '1/x ka Derivative (Step-by-Step)',
    steps: [
      'Step 1: Sabse pehle 1/x ko power form mein x⁻¹ likho.',
      'Step 2: Power Rule lagane par d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
    ],
    createdAt: 'Today, 7:45 PM'
  },
  {
    id: 'seed-2',
    username: 'demo_student',
    source: 'Phone Mic',
    language: 'marathi',
    query: 'तीन फॉर्मुला सांग ट्रिग्नोमेट्री चे',
    topic: 'Maths · Trigonometry',
    title: 'त्रिकोणमितीचे ३ महत्त्वाचे फॉर्मुले',
    steps: [
      '1. sin²θ + cos²θ = 1',
      '2. 1 + tan²θ = sec²θ',
      '3. 1 + cot²θ = cosec²θ'
    ],
    createdAt: 'Yesterday, 9:10 PM'
  }
];

function hashPassword(pw) {
  return crypto.createHash('sha256').update(String(pw || '')).digest('hex');
}

const DEFAULT_USERS = [
  {
    username: 'demo_student',
    fullName: 'Tanishq (Class 9)',
    grade: 'Class 9',
    assistantName: 'Jarvis',
    passwordHash: hashPassword('1234'),
    createdAt: new Date().toISOString()
  }
];

function ensureDataStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(SESSIONS_FILE)) {
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(DEFAULT_SESSIONS, null, 2), 'utf8');
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(DEFAULT_USERS, null, 2), 'utf8');
  }
}

function readJson(file, fallback) {
  ensureDataStore();
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [...fallback];
  }
}

function writeJson(file, data) {
  ensureDataStore();
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

function sanitizeUser(u) {
  if (!u) return null;
  return {
    username: u.username,
    fullName: u.fullName,
    grade: u.grade,
    assistantName: u.assistantName || 'Jarvis'
  };
}

function getEnvGeminiKey() {
  const k = (process.env.GEMINI_API_KEY || '').trim();
  return k && !k.startsWith('your_optional_') ? k : '';
}

async function askLiveGemini({ query, language, apiKey, assistantName }) {
  const langLabel = (SUPPORTED_LANGUAGES[language] || SUPPORTED_LANGUAGES.hinglish).label;
  const prompt = `You are ${assistantName || 'SawaalBol'}, a friendly Indian school tutor. Answer in ${langLabel} in 3 short numbered steps (plain text, easy to read aloud). Question: ${query}`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  if (!resp.ok) throw new Error(`Gemini API ${resp.status}`);
  const data = await resp.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!text) throw new Error('Empty Gemini response');
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  return {
    status: 'ok',
    topic: `${assistantName || 'Gemini'} · ${langLabel}`,
    title: query.slice(0, 60),
    steps: lines.length ? lines : [text],
    spokenText: lines.join(' '),
    followUpHint: 'Ask any follow-up question!'
  };
}

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStaticFile(res, urlPath) {
  const safePath = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);
  if (!fullPath.startsWith(PUBLIC_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }
  const ext = path.extname(fullPath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(fullPath));
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = reqUrl.pathname;

  try {
    if (pathname === '/api/tts' && req.method === 'GET') {
      const text = (reqUrl.searchParams.get('text') || '').trim().slice(0, 200);
      const lang = (reqUrl.searchParams.get('lang') || 'en').trim();
      const langMap = {
        hinglish: 'hi', hindi: 'hi', english: 'en', marathi: 'mr',
        tamil: 'ta', telugu: 'te', bengali: 'bn', gujarati: 'gu',
        kannada: 'kn', malayalam: 'ml', punjabi: 'pa'
      };
      const tl = langMap[lang] || 'en';
      if (!text) {
        res.writeHead(400);
        return res.end('Missing text');
      }
      try {
        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(text)}`;
        const upstream = await fetch(ttsUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (!upstream.ok) throw new Error('TTS upstream failed');
        const buf = Buffer.from(await upstream.arrayBuffer());
        res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Content-Length': buf.length });
        return res.end(buf);
      } catch {
        res.writeHead(204);
        return res.end();
      }
    }

    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, { status: 'ok', app: 'SawaalBol' });
    }

    // Student Account Database APIs (Register, Login, Update Assistant Name)
    if (pathname === '/api/auth/register' && req.method === 'POST') {
      const body = await readRequestBody(req);
      const username = (body.username || '').trim().toLowerCase().replace(/^@/, '');
      const password = (body.password || '').trim();
      const fullName = (body.fullName || username || 'Student').trim();
      const grade = (body.grade || 'Class 9').trim();
      const assistantName = (body.assistantName || 'Jarvis').trim();

      if (!username || !password) {
        return sendJson(res, 400, { error: 'Username and password are required.' });
      }
      const users = readJson(USERS_FILE, DEFAULT_USERS);
      if (users.some((u) => u.username === username)) {
        return sendJson(res, 409, { error: 'Username already exists. Please log in.' });
      }
      const newUser = {
        username,
        fullName,
        grade,
        assistantName,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      writeJson(USERS_FILE, users);
      return sendJson(res, 200, { status: 'ok', user: sanitizeUser(newUser) });
    }

    if (pathname === '/api/auth/login' && req.method === 'POST') {
      const body = await readRequestBody(req);
      const username = (body.username || '').trim().toLowerCase().replace(/^@/, '');
      const password = (body.password || '').trim();
      const users = readJson(USERS_FILE, DEFAULT_USERS);
      const user = users.find((u) => u.username === username && u.passwordHash === hashPassword(password));
      if (!user) {
        return sendJson(res, 401, { error: 'Wrong username or password.' });
      }
      return sendJson(res, 200, { status: 'ok', user: sanitizeUser(user) });
    }

    if (pathname === '/api/auth/profile' && req.method === 'POST') {
      const body = await readRequestBody(req);
      const username = (body.username || 'demo_student').trim().toLowerCase().replace(/^@/, '');
      const assistantName = (body.assistantName || 'Jarvis').trim();
      const grade = (body.grade || '').trim();
      const users = readJson(USERS_FILE, DEFAULT_USERS);
      const idx = users.findIndex((u) => u.username === username);
      if (idx === -1) {
        return sendJson(res, 404, { error: 'Account not found.' });
      }
      users[idx].assistantName = assistantName;
      if (grade) users[idx].grade = grade;
      writeJson(USERS_FILE, users);
      return sendJson(res, 200, { status: 'ok', user: sanitizeUser(users[idx]) });
    }

    if (pathname === '/api/history' && req.method === 'GET') {
      const username = (reqUrl.searchParams.get('username') || 'demo_student').trim().toLowerCase();
      const all = readJson(SESSIONS_FILE, DEFAULT_SESSIONS);
      const filtered = all.filter((s) => !s.username || s.username === username);
      return sendJson(res, 200, { sessions: filtered.length ? filtered : all.slice(0, 5) });
    }

    if (pathname === '/api/ask' && req.method === 'POST') {
      const body = await readRequestBody(req);
      const activeKey = getEnvGeminiKey();
      const assistantName = (body.assistantName || 'Jarvis').trim();

      let result;
      if (activeKey && body.query && body.query !== '[noise]') {
        try {
          result = await askLiveGemini({
            query: body.query,
            language: body.language || 'hinglish',
            apiKey: activeKey,
            assistantName
          });
        } catch {
          result = buildDoubtResponse({
            query: body.query || '',
            language: body.language || 'hinglish',
            mode: body.mode || 'normal',
            hasPhoto: Boolean(body.hasPhoto),
            assistantName
          });
        }
      } else {
        result = buildDoubtResponse({
          query: body.query || '',
          language: body.language || 'hinglish',
          mode: body.mode || 'normal',
          hasPhoto: Boolean(body.hasPhoto),
          assistantName
        });
      }

      if (result.status === 'ok' && body.saveToHistory !== false) {
        const sessions = readJson(SESSIONS_FILE, DEFAULT_SESSIONS);
        sessions.unshift({
          id: `sb-${Date.now()}`,
          username: (body.username || 'demo_student').toLowerCase(),
          source: body.hasPhoto ? 'Photo + Voice' : 'Phone Mic',
          language: body.language || 'hinglish',
          query: body.query,
          topic: result.topic,
          title: result.title,
          steps: result.steps,
          createdAt: 'Just now'
        });
        writeJson(SESSIONS_FILE, sessions.slice(0, 50));
      }

      return sendJson(res, 200, result);
    }

    if (pathname === '/api/practice' && req.method === 'POST') {
      const body = await readRequestBody(req);
      return sendJson(res, 200, evaluateSpeakPractice({
        transcript: body.transcript || '',
        topic: body.topic || ''
      }));
    }

    if (pathname === '/api/alexa-sync' && req.method === 'POST') {
      const body = await readRequestBody(req);
      const query = (body.query || '1/x ka derivative step by step batao').trim();
      const result = buildDoubtResponse({ query, language: body.language || 'hinglish' });
      const sessions = readJson(SESSIONS_FILE, DEFAULT_SESSIONS);
      const syncedEntry = {
        id: `alexa-${Date.now()}`,
        username: (body.username || 'demo_student').toLowerCase(),
        source: `Synced from ${body.deviceName || 'Alexa Echo Dot'}`,
        language: body.language || 'hinglish',
        query,
        topic: result.topic,
        title: result.title,
        steps: result.steps,
        createdAt: 'Just now'
      };
      sessions.unshift(syncedEntry);
      writeJson(SESSIONS_FILE, sessions.slice(0, 50));
      return sendJson(res, 200, { status: 'synced', entry: syncedEntry, sessions });
    }

    serveStaticFile(res, pathname);
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Server error' });
  }
});

ensureDataStore();
server.listen(PORT, '0.0.0.0', () => {
  console.log(`SawaalBol running at http://localhost:${PORT}`);
});
