// Vercel Serverless Function: Secure proxy for Sarvam AI Text-to-Speech
// Set SARVAM_API_KEY in Vercel Project Settings -> Environment Variables

export const config = {
  runtime: 'nodejs',
};

const SUPPORTED_LANGS = new Set([
  'hi-IN',
  'en-IN',
  'ta-IN',
  'te-IN',
  'kn-IN',
  'bn-IN',
  'ml-IN',
]);

interface RequestBody {
  text?: string;
  target_language_code?: string;
  speaker?: string;
}

export default async function handler(
  req: { method?: string; body?: RequestBody | string },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    setHeader: (name: string, value: string) => void;
  }
) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: 'SARVAM_API_KEY not configured on server',
      fallback: true,
    });
    return;
  }

  let body: RequestBody = {};
  try {
    body = typeof req.body === 'string' ? (JSON.parse(req.body) as RequestBody) : (req.body ?? {});
  } catch {
    res.status(400).json({ error: 'Invalid JSON body' });
    return;
  }

  const text = (body.text ?? '').trim().slice(0, 1400);
  if (!text) {
    res.status(400).json({ error: 'Text is required' });
    return;
  }

  const lang = SUPPORTED_LANGS.has(body.target_language_code ?? '')
    ? (body.target_language_code as string)
    : 'hi-IN';

  const speaker = body.speaker || 'anushka';

  try {
    const response = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': apiKey,
      },
      body: JSON.stringify({
        inputs: [text],
        target_language_code: lang,
        speaker,
        model: 'bulbul:v2',
        pace: 1.0,
        enable_preprocessing: true,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      res.status(response.status).json({
        error: 'Sarvam AI TTS failed',
        detail: detail.slice(0, 300),
        fallback: true,
      });
      return;
    }

    const data = (await response.json()) as { audios?: string[] };
    const audioBase64 = data.audios?.[0];
    if (!audioBase64) {
      res.status(502).json({ error: 'No audio returned by Sarvam AI', fallback: true });
      return;
    }

    res.status(200).json({ audio: audioBase64, format: 'wav', provider: 'sarvam' });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'TTS proxy error',
      fallback: true,
    });
  }
}
