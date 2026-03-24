import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  SUPABASE_URL: process.env.SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || '',
  PORT: parseInt(process.env.PORT || '4000', 10),
};

if (!ENV.OPENAI_API_KEY) console.warn('⚠️  OPENAI_API_KEY missing in .env');
if (!ENV.SUPABASE_URL) console.warn('⚠️  SUPABASE_URL missing in .env');
if (!ENV.SUPABASE_ANON_KEY) console.warn('⚠️  SUPABASE_ANON_KEY missing in .env');
