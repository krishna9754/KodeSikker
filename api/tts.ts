// Vercel Serverless Function: Secure proxy for Sarvam AI Text-to-Speech (bulbul:v3, speaker: shubh)
// Uses process.env.SARVAM_API_KEY set in Vercel Project Settings -> Environment Variables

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
  language_code?: string;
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

  const text = (body.text ?? '').trim().slice(0, 2400);
  if (!text) {
    res.status(400).json({ error: 'Text is required' });
    return;
  }

  const requestedLang = body.language_code ?? body.target_language_code ?? 'hi-IN';
  const lang = SUPPORTED_LANGS.has(requestedLang) ? requestedLang : 'hi-IN';
  const speaker = (body.speaker || 'shubh').toLowerCase();

  try {
    // Primary: Sarvam AI bulbul:v3 schema with shubh voice
    const response = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': apiKey,
      },
      body: JSON.stringify({
        text,
        language_code: lang,
        model: 'bulbul:v3',
        speaker,
        pace: 1.0,
        temperature: 0.6,
        speech_sample_rate: 24000,
        output_audio_codec: 'mp3',
      }),
    });

    if (response.ok) {
      const data = (await response.json()) as { audios?: string[]; audio?: string };
      const audioBase64 = data.audios?.[0] ?? data.audio;
      if (audioBase64) {
        res.status(200).json({
          audio: audioBase64,
          mime: 'audio/mpeg',
          provider: 'sarvam',
          model: 'bulbul:v3',
          speaker,
        });
        return;
      }
    }

    // Fallback attempt using legacy inputs/target_language_code payload for bulbul:v3
    const errText = await response.text().catch(() => '');
    const retryRes = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': apiKey,
      },
      body: JSON.stringify({
        inputs: [text],
        target_language_code: lang,
        speaker,
        model: 'bulbul:v3',
        pace: 1.0,
      }),
    });

    if (retryRes.ok) {
      const retryData = (await retryRes.json()) as { audios?: string[]; audio?: string };
      const audioBase64 = retryData.audios?.[0] ?? retryData.audio;
      if (audioBase64) {
        res.status(200).json({
          audio: audioBase64,
          mime: 'audio/wav',
          provider: 'sarvam',
          model: 'bulbul:v3',
          speaker,
        });
        return;
      }
    }

    const retryErr = await retryRes.text().catch(() => '');
    res.status(retryRes.status || response.status).json({
      error: 'Sarvam AI TTS failed',
      detail: (retryErr || errText).slice(0, 400),
      fallback: true,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'TTS proxy error',
      fallback: true,
    });
  }
}
