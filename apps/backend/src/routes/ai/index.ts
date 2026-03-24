import { Router, Request, Response } from 'express';
import { runCrmAgent } from '../../agents/crmAgent';

export const aiRouter = Router();

/**
 * POST /chat-crm
 * Hindi/Hinglish text CRM agent
 * Body: { query: string }
 */
aiRouter.post('/chat-crm', async (req: Request, res: Response) => {
  const { query } = req.body as { query?: string };
  if (!query || query.trim() === '') {
    res.status(400).json({ error: 'query field required hai.' });
    return;
  }
  try {
    const reply = await runCrmAgent(query.trim());
    res.json({ reply });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /voice-agent
 * Same agent — receives voice-transcribed Hinglish text
 * Body: { query: string }
 */
aiRouter.post('/voice-agent', async (req: Request, res: Response) => {
  const { query } = req.body as { query?: string };
  if (!query || query.trim() === '') {
    res.status(400).json({ error: 'Awaaz se text nahi mila. Dobara boliye.' });
    return;
  }
  try {
    const reply = await runCrmAgent(query.trim());
    res.json({ reply, source: 'voice' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
