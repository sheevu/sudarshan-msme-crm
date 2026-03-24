import { createClient } from '@supabase/supabase-js';
import { ENV } from '../config/env';

export const supabase = createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY);

// Helper: get customer balance (total unpaid invoices)
export async function getCustomerBalance(customerName: string): Promise<string> {
  const { data, error } = await supabase
    .from('invoices')
    .select('total_amount, status, customers(business_name)')
    .ilike('customers.business_name', `%${customerName}%`)
    .in('status', ['Pending', 'Partially Paid', 'Overdue']);

  if (error || !data) return 'Balance fetch mein error aaya. Baad mein try karein.';
  const total = data.reduce((sum: number, inv: any) => sum + (inv.total_amount || 0), 0);
  return total > 0
    ? `${customerName} ka total due amount hai ₹${total.toLocaleString('en-IN')}.`
    : `${customerName} ka koi pending amount nahi hai. Sab clear hai! ✅`;
}

// Helper: get today's tasks
export async function getTodaysTasks(): Promise<string> {
  const today = new Date().toISOString().split('T')[0];
  const { data, error } = await supabase
    .from('tasks')
    .select('title, status')
    .eq('due_date', today)
    .eq('status', 'Pending');

  if (error || !data || data.length === 0) return 'Aaj ke liye koi pending task nahi hai.';
  const list = data.map((t: any, i: number) => `${i + 1}. ${t.title}`).join('\n');
  return `Aaj ke ${data.length} pending tasks:\n${list}`;
}
