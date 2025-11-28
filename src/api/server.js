const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '20mb' }));

app.post('/api/predict', async (req, res) => {
  // req.body.image is base64
  // TODO: integrate model here (tf, torch). For now return mock
  res.json({ label: 'Pataka', score: 0.86, meaning: 'Flag — used for ...' });
});

app.post('/api/analyze-video', (req, res) => {
  // Accept video, run batch analysis
  res.json({ status: 'ok', details: 'video analyzed (mock)' });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3000, () => console.log('API server running on http://localhost:3000'));
