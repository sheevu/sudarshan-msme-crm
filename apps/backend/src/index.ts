import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { aiRouter } from './routes/ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Sudarshan CRM Backend chal raha hai! 🕉️' });
});

// AI Routes
app.use('/', aiRouter);

app.listen(PORT, () => {
  console.log(`🚀 Sudarshan CRM Backend running on http://localhost:${PORT}`);
});
