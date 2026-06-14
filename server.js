const express = require('express');
const path    = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── API key lives here, never sent to the browser ─────────────────────
const OWM_KEY = 'e1343fb8afd2ee6b7f87a9e1e32c3be7';
const OWM_BASE = 'https://api.openweathermap.org/data/2.5';

// ── Serve the frontend ────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── Proxy: current weather by city ───────────────────────────────────
app.get('/api/weather', async (req, res) => {
  const { q, lat, lon, units = 'metric' } = req.query;
  try {
    const location = q
      ? `q=${encodeURIComponent(q)}`
      : `lat=${lat}&lon=${lon}`;
    const url = `${OWM_BASE}/weather?${location}&units=${units}&appid=${OWM_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Proxy error: ' + err.message });
  }
});

// ── Proxy: 5-day forecast ─────────────────────────────────────────────
app.get('/api/forecast', async (req, res) => {
  const { q, lat, lon, units = 'metric' } = req.query;
  try {
    const location = q
      ? `q=${encodeURIComponent(q)}`
      : `lat=${lat}&lon=${lon}`;
    const url = `${OWM_BASE}/forecast?${location}&units=${units}&appid=${OWM_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Proxy error: ' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Skies server running → http://localhost:${PORT}`);
});
