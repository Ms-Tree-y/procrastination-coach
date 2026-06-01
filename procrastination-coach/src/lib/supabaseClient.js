import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

export default supabase;

export async function initDB() {
  try {
    const { error } = await supabase.from('tasks').select('id').limit(1);
    if (error) {
      console.warn(
        '⚠️ Tasks table not found. Please run this SQL in your Supabase SQL Editor:\n\n' +
        `CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  title TEXT,
  deadline DATE,
  steps JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  status TEXT DEFAULT 'active'
);`
      );
      return false;
    }
    console.log('✅ Database ready.');
    return true;
  } catch (err) {
    console.error('Database init check failed:', err);
    return false;
  }
}
