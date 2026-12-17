'use strict';

const prompts = require('../prompts/prompts.js');
const { sendJson, readJsonBody, renderPromptTemplate, callGeminiJson } = require('./_gemini.js');

const MIN_WORDS = 35;
const MAX_WORDS = 50;
const HARD_MAX_WORDS = 55;
const HARD_MIN_WORDS = 12;

const PASSAGE_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    passage: { type: 'STRING' }
  },
  required: ['title', 'passage']
};

/**
 * Normalizes typography and enforces word-count bounds compatible with the typing stage.
 * @param {string} rawText
 * @returns {{ text: string, wordCount: number }}
 */
function sanitizePassageText(rawText) {
  let text = String(rawText || '')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\s+/g, ' ')
    .trim();

  let words = text ? text.split(' ').filter(Boolean) : [];
  if (words.length > HARD_MAX_WORDS) {
    const sliced = words.slice(0, HARD_MAX_WORDS).join(' ');
    const lastSentenceEnd = Math.max(
      sliced.lastIndexOf('.'),
      sliced.lastIndexOf('!'),
      sliced.lastIndexOf('?')
    );

    if (lastSentenceEnd > 80) {
      text = sliced.slice(0, lastSentenceEnd + 1).trim();
    } else {
      text = words.slice(0, MAX_WORDS).join(' ').replace(/[,;:\-]+$/, '') + '.';
    }
    words = text.split(' ').filter(Boolean);
  }

  return {
    text,
    wordCount: words.length
  };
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

  const rawTopic = typeof body.topic === 'string' ? body.topic.trim() : '';
  if (!rawTopic) {
    return sendJson(res, 400, {
      error: 'Please enter a topic (for example: Space, Avengers, or Cricket).'
    });
  }

  if (rawTopic.length > 80) {
    return sendJson(res, 400, {
      error: 'Topic is too long. Please keep it under 80 characters.'
    });
  }

  const rawDifficulty = typeof body.difficulty === 'string' ? body.difficulty.trim().toLowerCase() : 'easy';
  const difficulty = ['easy', 'medium', 'hard'].includes(rawDifficulty) ? rawDifficulty : 'easy';

  const promptText = renderPromptTemplate(prompts.PASSAGE_GENERATOR_PROMPT, {
    topic: rawTopic,
    difficulty,
    minWords: MIN_WORDS,
    maxWords: MAX_WORDS
  });

  try {
    const aiResult = await callGeminiJson({
      prompt: promptText,
      schema: PASSAGE_RESPONSE_SCHEMA,
      temperature: 0.75,
      maxOutputTokens: 300
    });

    const { text, wordCount } = sanitizePassageText(aiResult && aiResult.passage);
    if (!text || wordCount < HARD_MIN_WORDS) {
      return sendJson(res, 502, {
        error: 'The AI did not generate a usable passage. Please try again.'
      });
    }

    const rawTitle = aiResult && typeof aiResult.title === 'string' ? aiResult.title : '';
    const cleanTitle = rawTitle.replace(/\s+/g, ' ').trim().slice(0, 60) || `${rawTopic} Practice`;

    return sendJson(res, 200, {
      title: cleanTitle,
      topic: rawTopic,
      difficulty,
      text,
      wordCount
    });
  } catch (err) {
    console.error('[api/generate-passage] Error:', err && err.message ? err.message : err);
    return sendJson(res, err.statusCode || 502, {
      error: err.publicMessage || 'Could not generate a passage right now. Please try again.'
    });
  }
};
