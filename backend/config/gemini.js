const { GoogleGenAI } = require('@google/genai');

/**
 * Initialize the Google GenAI client using GEMINI_API_KEY.
 */
const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

module.exports = { getGeminiClient };
