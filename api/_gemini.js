'use strict';

const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const GEMINI_TIMEOUT_MS = 15000;

/**
 * Sends a standardized JSON response from a Node/Vercel serverless handler.
 * @param {import('http').ServerResponse} res
 * @param {number} statusCode
 * @param {object} payload
 */
function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

/**
 * Safely reads and parses a JSON request body in both Vercel and plain Node HTTP servers.
 * @param {import('http').IncomingMessage & { body?: unknown }} req
 * @returns {Promise<Record<string, unknown>>}
 */
async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }

  if (typeof req.body === 'string') {
    return req.body.trim() ? JSON.parse(req.body) : {};
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

/**
 * Replaces {{key}} placeholders in an editable prompt template.
 * @param {string} template
 * @param {Record<string, unknown>} variables
 * @returns {string}
 */
function renderPromptTemplate(template, variables) {
  let rendered = String(template || '');
  Object.entries(variables || {}).forEach(([key, value]) => {
    const token = `{{${key}}}`;
    const replacement = value === undefined || value === null ? '' : String(value);
    rendered = rendered.split(token).join(replacement);
  });
  return rendered;
}

/**
 * Strips optional markdown code fences and parses a JSON response string.
 * @param {string} rawText
 * @returns {unknown}
 */
function parseJsonSafely(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) {
    throw new Error('Empty response from Gemini API.');
  }

  const cleaned = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  return JSON.parse(cleaned);
}

/**
 * Calls Google Gemini generateContent REST API with structured JSON output.
 * @param {{ prompt: string, schema: object, temperature?: number, maxOutputTokens?: number }} options
 * @returns {Promise<any>}
 */
async function callGeminiJson({ prompt, schema, temperature = 0.7, maxOutputTokens = 512 }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !String(apiKey).trim()) {
    const err = new Error('GEMINI_API_KEY is not configured.');
    err.statusCode = 503;
    err.publicMessage = 'AI service is not configured yet. Please add GEMINI_API_KEY to your environment.';
    throw err;
  }

  const model = (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL).trim();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          temperature,
          maxOutputTokens,
          responseMimeType: 'application/json',
          responseSchema: schema
        }
      }),
      signal: controller.signal
    });
  } catch (networkErr) {
    const isTimeout = networkErr && networkErr.name === 'AbortError';
    const err = new Error(isTimeout ? 'Gemini request timed out.' : 'Network error reaching Gemini API.');
    err.statusCode = 504;
    err.publicMessage = isTimeout
      ? 'The AI request took too long to respond. Please try again.'
      : 'Could not connect to the AI service. Please check your connection and try again.';
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    const err = new Error(`Gemini API returned HTTP ${response.status}: ${errorBody.slice(0, 200)}`);
    err.statusCode = response.status === 429 ? 429 : 502;
    err.publicMessage = response.status === 429
      ? 'AI rate limit reached. Please wait a moment and try again.'
      : 'AI service is temporarily unavailable. Please try again in a moment.';
    throw err;
  }

  const payload = await response.json().catch(() => null);
  const candidate = payload && Array.isArray(payload.candidates) ? payload.candidates[0] : null;
  const parts = candidate && candidate.content && Array.isArray(candidate.content.parts)
    ? candidate.content.parts
    : [];
  const rawText = parts.map((part) => (part && part.text ? part.text : '')).join('').trim();

  try {
    return parseJsonSafely(rawText);
  } catch (parseErr) {
    const err = new Error(`Invalid JSON returned by Gemini: ${parseErr.message}`);
    err.statusCode = 502;
    err.publicMessage = 'The AI returned an unexpected response format. Please try again.';
    throw err;
  }
}

module.exports = {
  sendJson,
  readJsonBody,
  renderPromptTemplate,
  callGeminiJson
};
