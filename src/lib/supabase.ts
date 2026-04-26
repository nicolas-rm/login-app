import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl) {
    throw new Error('VITE_SUPABASE_URL no está configurada.');
}

if (!supabaseAnonKey) {
    throw new Error('VITE_SUPABASE_ANON_KEY no está configurada.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
