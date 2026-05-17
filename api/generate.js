export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { title, unitName, ref } = req.body;

  if (!title || !unitName || !ref) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const prompt = `You are a biology and bioinformatics professor writing concise exam-focused study notes for a student.

Chapter: "${title}" (${unitName})

Use the following slide content from the student's actual lecture PPT as your primary reference:
---
${ref}
---

Write comprehensive notes covering all key points from the slides above. Use this HTML structure only: <h3>, <p>, <ul>, <li>, <strong>, <table>, <tr>, <th>, <td>.
- Use <h3> for each major subtopic
- Bold key terms with <strong>
- Use tables for comparisons where appropriate
- Be thorough, clear, and exam-ready
- No preamble or closing remarks`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'API error' });
    }

    const html = data.content.map((b) => b.text || '').join('');
    return res.status(200).json({ html });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
