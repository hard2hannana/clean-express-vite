import 'dotenv/config';
import express, { json } from 'express';
import cors from "cors";
import { OpenAI } from 'openai/client.js';

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
    apiKey: process.env.AI_KEY,
    baseURL: process.env.AI_URL,
});
const SYSTEM_PROMPT = "You are a helpful assistant who translates English to the chosen language."     

// Your existing API route(s)
app.post('/api/translate', async (req, res) => {
  const userPrompt = req.body.prompt;
  const response = await openai.responses.create({
    model: process.env.AI_MODEL,
    instructions: SYSTEM_PROMPT,
    input: [
    {
      role: "user",
      content: userPrompt,
    },
  ],
    });
    res.json({text: response.output_text})

});
// Start the server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
