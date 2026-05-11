import 'dotenv/config';
import express from 'express';
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Your existing API route(s)
app.post('/translate', async (req, res) => {
  // ...OpenAI translation logic as before...
});

// Start the server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
