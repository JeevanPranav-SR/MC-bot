const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { askGroq } = require('./hc-ai');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
  const question = (req.body && req.body.question) || '';
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'Missing question in request body.' });
  }

  const answer = await askGroq(question);
  res.json({ answer });
});

app.listen(PORT, () => {
  console.log(`Ad HC BOT web server listening on http://localhost:${PORT}`);
});





