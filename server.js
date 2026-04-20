import express from 'express'
import fetch from 'node-fetch'

const app = express()
app.use(express.json())

const API_KEY = process.env.ANTHROPIC_API_KEY

app.post('/api/ask', async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not set in environment variables' })
  }
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
        'x-api-key': API_KEY,
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 600,
        messages: [{ role: 'user', content: req.body.prompt }],
      }),
    })
    const data = await response.json()
    if (data.error) return res.status(400).json({ error: data.error.message })
    res.json({ text: data.content?.[0]?.text || '' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.get('/', (req, res) => {
  res.json({ status: 'Conflict Coach server is running' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, '0.0.0.0', () => console.log(`Conflict Coach server running on port ${PORT}`))
