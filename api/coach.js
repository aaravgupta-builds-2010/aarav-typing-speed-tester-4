'use strict';

const prompts = require('../prompts/prompts.js');
const { sendJson, readJsonBody, renderPromptTemplate, callGeminiJson } = require('./_gemini.js');

const COACH_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    weakestKeys: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          key: { type: 'STRING' },
          errors: { type: 'INTEGER' },
          detail: { type: 'STRING' }
        },
        required: ['key', 'errors', 'detail']
      }
    },
    tip: { type: 'STRING' }
  },
  required: ['weakestKeys', 'tip']
};

/**
 * Normalizes Gemini's weakestKeys list to exactly 3 clean, display-ready items.
 * @param {unknown} rawKeys
 * @param {object} errorAnalysis
 * @returns {Array<{ key: string, errors: number, detail: string }>}
 */
function normalizeWeakestKeys(rawKeys, errorAnalysis) {
  const cleaned = (Array.isArray(rawKeys) ? rawKeys : [])
    .filter((item) => item && typeof item.key === 'string' && item.key.trim())
    .map((item) => ({
      key: item.key.trim().slice(0, 12),
      errors: Math.max(0, Number.isFinite(Number(item.errors)) ? Math.round(Number(item.errors)) : 0),
      detail: typeof item.detail === 'string' && item.detail.trim()
        ? item.detail.trim().slice(0, 80)
        : 'Needs steady finger placement'
    }));

  const seen = new Set(cleaned.map((item) => item.key.toLowerCase()));
  const recordedMistakes = Array.isArray(errorAnalysis && errorAnalysis.mistakesByExpectedKey)
    ? errorAnalysis.mistakesByExpectedKey
    : [];

  for (const entry of recordedMistakes) {
    if (cleaned.length >= 3) break;
    const keyLabel = String(entry.key || '').trim();
    if (!keyLabel || seen.has(keyLabel.toLowerCase())) continue;
    seen.add(keyLabel.toLowerCase());
    const topWrong = Array.isArray(entry.mistypedAs) && entry.mistypedAs[0]
      ? `Mistyped as "${entry.mistypedAs[0].char}"`
      : 'Missed during run';
    cleaned.push({
      key: keyLabel.slice(0, 12),
      errors: Math.max(0, Number(entry.count) || 0),
      detail: topWrong
    });
  }

  const fallbackKeys = [
    { key: 'E', errors: 0, detail: 'High-frequency vowel drill' },
    { key: 'T', errors: 0, detail: 'Home-row reach consistency' },
    { key: 'Space', errors: 0, detail: 'Word transition cadence' }
  ];

  for (const fallback of fallbackKeys) {
    if (cleaned.length >= 3) break;
    if (!seen.has(fallback.key.toLowerCase())) {
      seen.add(fallback.key.toLowerCase());
      cleaned.push(fallback);
    }
  }

  return cleaned.slice(0, 3);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: 'Invalid JSON request body.' });
  }

  const originalPassage = typeof body.originalPassage === 'string' ? body.originalPassage.trim() : '';
  const typedText = typeof body.typedText === 'string' ? body.typedText : '';
  const wpm = Number(body.wpm);
  const accuracy = Number(body.accuracy);
  const duration = Number(body.duration) || 30;
  const difficulty = typeof body.difficulty === 'string' ? body.difficulty.trim() : 'easy';
  const errorAnalysis = body.errorAnalysis && typeof body.errorAnalysis === 'object'
    ? body.errorAnalysis
    : {};

  if (!originalPassage || !Number.isFinite(wpm) || !Number.isFinite(accuracy)) {
    return sendJson(res, 400, {
      error: 'Missing required typing test data (passage, WPM, or accuracy).'
    });
  }

  const attemptedChars = Number(errorAnalysis.charactersAttempted) || typedText.length;
  if (attemptedChars <= 0) {
    return sendJson(res, 400, {
      error: 'Type at least a few characters during the test before requesting AI Coach feedback.'
    });
  }

  const promptText = renderPromptTemplate(prompts.AI_COACH_PROMPT, {
    wpm: Math.max(0, Math.round(wpm)),
    accuracy: Math.max(0, Math.min(100, Math.round(accuracy))),
    difficulty,
    duration,
    originalPassage: originalPassage.slice(0, 1200),
    typedText: typedText.slice(0, 1200),
    errorAnalysis: JSON.stringify(errorAnalysis, null, 2).slice(0, 2500)
  });

  try {
    const aiResult = await callGeminiJson({
      prompt: promptText,
      schema: COACH_RESPONSE_SCHEMA,
      temperature: 0.4,
      maxOutputTokens: 450
    });

    const tip = aiResult && typeof aiResult.tip === 'string' ? aiResult.tip.trim() : '';
    if (!tip) {
      return sendJson(res, 502, {
        error: 'AI Coach returned an incomplete response. Please try again.'
      });
    }

    const weakestKeys = normalizeWeakestKeys(aiResult.weakestKeys, errorAnalysis);

    return sendJson(res, 200, {
      weakestKeys,
      tip
    });
  } catch (err) {
    console.error('[api/coach] Error:', err && err.message ? err.message : err);
    return sendJson(res, err.statusCode || 502, {
      error: err.publicMessage || 'AI Coach is temporarily unavailable. Please try again.'
    });
  }
};
