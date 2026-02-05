export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const TAVUS_API_KEY = process.env.TAVUS_API_KEY;
  const { id } = req.query;

  if (!TAVUS_API_KEY) {
    return res.status(500).json({ message: 'Server not configured' });
  }

  try {
    const response = await fetch(`https://api.tavus.io/v2/conversations/${id}`, {
      method: req.method,
      headers: { 'x-api-key': TAVUS_API_KEY },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `Error: ${response.status}`);
    }

    if (req.method === 'DELETE') {
      return res.status(200).json({ success: true });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
