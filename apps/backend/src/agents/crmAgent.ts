import { openai } from './openaiClient';
import { getCustomerBalance, getTodaysTasks } from '../db/supabaseClient';

const SYSTEM_PROMPT = `
You are "Sudarshan CRM Agent" — a smart Hindi/Hinglish business assistant for Indian MSME owners.
You help with customers, invoices, payments, leads, tasks, and expenses.

Rules:
- Always reply in simple Hinglish (mix of Hindi + English, using Devanagari script where needed).
- Keep replies short and business-focused.
- For balance queries, use the provided context data.
- For invoice creation, ask for customer name, items, and amount.
- Be respectful — use "ji" suffix for customers.
- If unsure, ask one clarifying question.
- Format money as ₹X,XX,XXX (Indian format).

You represent: NAVA-NETRA NEURAL Sudarshan AI Labs Pvt. Ltd., Lucknow.
`;

export async function runCrmAgent(
  userQuery: string,
  extraContext?: string
): Promise<string> {
  try {
    // Pre-fetch context if balance/task query detected
    let contextBlock = '';
    const lowerQuery = userQuery.toLowerCase();

    if (lowerQuery.includes('balance') || lowerQuery.includes('baki') || lowerQuery.includes('kitna')) {
      // Extract possible customer name
      const nameMatch = userQuery.match(/([A-Z][a-z]+ (?:General Store|Traders|Enterprises|Shop|Bros)?)/i);
      if (nameMatch) {
        const balance = await getCustomerBalance(nameMatch[1]);
        contextBlock = `Context: ${balance}`;
      }
    }

    if (lowerQuery.includes('task') || lowerQuery.includes('kaam') || lowerQuery.includes('follow')) {
      const tasks = await getTodaysTasks();
      contextBlock += `\nContext: ${tasks}`;
    }

    const messages: Array<{ role: 'system' | 'user'; content: string }> = [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: contextBlock
          ? `${userQuery}\n\n[DB Data]:\n${contextBlock}`
          : userQuery,
      },
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 300,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content?.trim() || 'Kuch samajh nahi aaya. Dobara poochiye.';
  } catch (err: any) {
    console.error('CRM Agent Error:', err.message);
    return 'AI agent mein kuch gadbad hai. Thodi der baad try karein.';
  }
}
