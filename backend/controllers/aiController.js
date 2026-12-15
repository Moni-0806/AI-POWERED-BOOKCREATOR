const { getGeminiClient } = require('../config/gemini');

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const RETRYABLE_STATUS_CODES = new Set([429, 503]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const extractApiError = (error) => {
  const status = error?.status || error?.code;
  const rawMessage = error?.message || '';

  try {
    const parsed = JSON.parse(rawMessage);
    const apiErr = parsed?.error || parsed;
    return {
      status: apiErr?.code || status || 500,
      message: apiErr?.message || rawMessage,
      apiStatus: apiErr?.status || '',
    };
  } catch {
    return {
      status: status || 500,
      message: rawMessage || 'AI request failed.',
      apiStatus: '',
    };
  }
};

/**
 * Call Gemini with automatic retries on transient 429/503 demand spikes.
 */
const generateTextWithRetry = async (ai, prompt, maxAttempts = 3) => {
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
      });
      return (response.text || '').trim();
    } catch (error) {
      lastError = error;
      const details = extractApiError(error);
      const isRetryable =
        RETRYABLE_STATUS_CODES.has(Number(details.status)) ||
        details.apiStatus === 'UNAVAILABLE' ||
        details.apiStatus === 'RESOURCE_EXHAUSTED';

      if (!isRetryable || attempt === maxAttempts) {
        const friendlyError = new Error(
          isRetryable
            ? 'The AI service is temporarily experiencing high demand. Please try again in a few seconds.'
            : details.message
        );
        friendlyError.statusCode = Number(details.status) || 500;
        throw friendlyError;
      }

      await sleep(attempt * 1500);
    }
  }

  throw lastError;
};

/**
 * Generate a book chapter outline using Gemini.
 */
const generateOutline = async (req, res, next) => {
  try {
    const { topic, description, numChapters = 5, style = 'Informative' } =
      req.body;

    if (!topic) {
      return res.status(400).json({ message: 'Topic or title is required.' });
    }

    const ai = getGeminiClient();
    const prompt = `Create a structured Book outline for "${topic}".
${description ? `Context: ${description}` : ''}
Writing style: ${style}.
Generate ${numChapters} chapters.
Respond ONLY with a valid JSON array where each item has "title" and "description" string fields.`;

    const rawText = await generateTextWithRetry(ai, prompt);
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    let outline;
    try {
      outline = JSON.parse(cleaned);
    } catch {
      outline = [
        {
          title: `Chapter 1: Introduction to ${topic}`,
          description: rawText || `Foundations of ${topic}.`,
        },
      ];
    }

    return res.json({ outline });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    return next(error);
  }
};

/**
 * Generate full markdown content for a single chapter using Gemini.
 */
const generateChapterContent = async (req, res, next) => {
  try {
    const {
      bookTitle = '',
      chapterTitle,
      description = '',
      style = 'Engaging and clear',
    } = req.body;

    if (!chapterTitle) {
      return res.status(400).json({ message: 'Chapter title is required.' });
    }

    const ai = getGeminiClient();
    const prompt = `Write a well-structured Book chapter in Markdown format.
Book Title: ${bookTitle}
Chapter Title: ${chapterTitle}
${description ? `Chapter Notes: ${description}` : ''}
Style: ${style}

Requirements:
- Start directly with engaging prose and subheadings (use ### for section headings).
- Do not wrap the response in markdown code fences.
- Aim for around 500-800 words of practical, polished writing.`;

    const content = await generateTextWithRetry(ai, prompt);
    return res.json({ content });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    return next(error);
  }
};

module.exports = { generateOutline, generateChapterContent };
