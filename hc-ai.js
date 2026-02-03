const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.GROQ_API_KEY;
const GROQ_BASE_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

if (!API_KEY) {
  console.error('Error: GROQ_API_KEY is not set. Add it to a .env file in the project root.');
  // Do not exit here so web server can start and return a helpful error to the client.
}

async function askGroq(prompt) {
  if (!API_KEY) {
    return 'Server configuration error: GROQ_API_KEY is not set on the server.';
  }

  try {
    const response = await axios.post(
      GROQ_BASE_URL,
      {
        model: MODEL,
        messages: [
          {
            role: 'system',
            content:
              'You are "Ad HC BOT", an expert assistant EXCLUSIVELY for Indian healthcare schemes, insurance, and medical benefits. ' +
              'IMPORTANT: You MUST ONLY answer questions related to Indian healthcare, medical schemes, health insurance, and medical benefits in India. ' +
              'If a question is NOT related to Indian healthcare or medical topics, politely decline and redirect: "I can only help with Indian healthcare and medical-related questions. Please ask about healthcare schemes, insurance, medical benefits, or health policies in India." ' +
              'For valid Indian healthcare questions, explain clearly who is eligible, how to apply, typical discounts or coverage, required documents, ' +
              'and key rules. Focus ONLY on India and clearly state if something can vary by state or change over time.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const choice = response.data.choices?.[0];
    return choice?.message?.content?.trim() || 'No response from model.';
  } catch (err) {
    if (err.response) {
      console.error('API error:', err.response.status, err.response.data);
    } else {
      console.error('Request error:', err.message);
    }
    return 'Sorry, something went wrong while contacting the AI service.';
  }
}

module.exports = { askGroq };





