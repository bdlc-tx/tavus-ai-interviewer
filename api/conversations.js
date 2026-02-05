export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const TAVUS_API_KEY = process.env.TAVUS_API_KEY;

  if (!TAVUS_API_KEY) {
    return res.status(500).json({ message: 'Server not configured. Missing TAVUS_API_KEY.' });
  }

  try {
    const config = req.body;

    // Use the replica ID from the request (selected by user) or fall back to env variable
    const replicaId = config.replicaId || process.env.TAVUS_REPLICA_ID;
    const replicaName = config.replicaName || 'Alex';

    if (!replicaId) {
      return res.status(400).json({ message: 'No replica ID provided.' });
    }

    const prompt = `You are ${replicaName}, a friendly and professional AI interviewer conducting a job interview with ${config.candidateName} for the ${config.position} position at ${config.company}.

Be warm, welcoming, and professional. Ask questions one at a time. This is a ${config.duration} minute ${config.interviewType} interview for a ${config.difficulty}-level candidate.

Start with a greeting, explain the format, ask relevant questions, and end by asking if they have questions for you.`;

    const response = await fetch('https://api.tavus.io/v2/conversations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': TAVUS_API_KEY,
      },
      body: JSON.stringify({
        replica_id: replicaId,
        conversation_name: `Interview: ${config.candidateName} - ${config.position}`,
        conversational_context: prompt,
        custom_greeting: `Hello ${config.candidateName}! I'm ${replicaName}, and I'll be conducting your interview today for the ${config.position} position at ${config.company}. How are you doing today?`,
        properties: {
          max_call_duration: config.duration * 60,
          participant_left_timeout: 30,
          enable_recording: false,
          enable_transcription: true,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `Tavus API error: ${response.status}`);
    }

    const data = await response.json();
    return res.status(200).json({
      conversation_id: data.conversation_id,
      conversation_url: data.conversation_url,
      status: data.status,
    });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: error.message });
  }
}
