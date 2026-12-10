
const OpenAI = require('openai');

let openrouter = null;

if (process.env.OPENROUTER_API_KEY) {
    openrouter = new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey: process.env.OPENROUTER_API_KEY,
    });
}

module.exports = openrouter;
