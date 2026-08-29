import { createClient } from '@supabase/supabase-js';

let supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mock.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'mock-anon-key';

// Validate URL
try {
  new URL(supabaseUrl);
} catch (e) {
  console.warn('Invalid VITE_SUPABASE_URL provided. Falling back to mock URL.');
  supabaseUrl = 'https://mock.supabase.co';
}

if (supabaseUrl === 'https://mock.supabase.co') {
  console.warn(
    'Supabase URL or Anon Key is missing. Using mock values. The application will not function properly without real credentials.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
