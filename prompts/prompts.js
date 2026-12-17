/**
 * ============================================================================
 * EDITABLE AI PROMPTS — SERVER-SIDE ONLY
 * ============================================================================
 * Edit either prompt below to change AI behavior without modifying API code.
 *
 * Placeholders in {{double_braces}} are automatically replaced on the server:
 *
 * AI_COACH_PROMPT placeholders:
 *   {{wpm}}              - User's calculated Words Per Minute
 *   {{accuracy}}         - User's calculated Accuracy percentage
 *   {{difficulty}}       - Test difficulty (easy | medium | hard)
 *   {{duration}}         - Test duration in seconds
 *   {{originalPassage}}  - Original passage shown in the test
 *   {{typedText}}        - Text the user typed during the test
 *   {{errorAnalysis}}    - JSON summary of keystroke mistakes
 *
 * PASSAGE_GENERATOR_PROMPT placeholders:
 *   {{topic}}            - Topic entered by the user
 *   {{difficulty}}       - Selected difficulty (easy | medium | hard)
 *   {{minWords}}         - Minimum target words (35)
 *   {{maxWords}}         - Maximum target words (50)
 * ============================================================================
 */

const AI_COACH_PROMPT = `You are an expert typing coach analyzing a completed typing test.

Test Metrics (calculated by the app — do not recalculate WPM or accuracy):
- WPM: {{wpm}}
- Accuracy: {{accuracy}}%
- Difficulty: {{difficulty}}
- Duration: {{duration}} seconds

Original Passage:
"{{originalPassage}}"

User Typed Text:
"{{typedText}}"

Typing Error Analysis (from actual keystroke mistakes):
{{errorAnalysis}}

Instructions:
1. Identify the user's 3 weakest keyboard keys based on the actual typing mistakes in the Error Analysis above. Prioritize keys with the highest mistake counts. If fewer than 3 distinct keys had mistakes, list the actual missed keys first and fill remaining slots up to 3 with high-frequency keys from the passage to drill for speed (with errors: 0).
2. For each of the 3 keys in weakestKeys, provide:
   - "key": short keycap label (e.g. "E", "T", "Space", ",")
   - "errors": integer count of actual mistakes for that key
   - "detail": concise 3-8 word explanation (e.g. "Often mistyped as R")
3. Write ONE short, personalised, actionable improvement tip (1-2 concise sentences) focused on fixing these specific errors.`;

const PASSAGE_GENERATOR_PROMPT = `Generate an original, engaging typing practice passage about the topic below.

Topic: {{topic}}
Target Difficulty: {{difficulty}}
Word Count: Strictly between {{minWords}} and {{maxWords}} words.

Rules:
- Write in clear, natural English suitable for typing practice.
- Use standard ASCII keyboard characters only (letters, numbers, spaces, commas, periods, apostrophes).
- Do NOT use emojis, bullet points, markdown formatting, or line breaks.
- Keep it as one cohesive paragraph.
- Also provide a short 2-5 word title for the passage.`;

module.exports = {
  AI_COACH_PROMPT,
  PASSAGE_GENERATOR_PROMPT
};
