
import { createClient } from '@supabase/supabase-js';

// Access environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Log a clear warning if keys are missing
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase credentials (SUPABASE_URL, SUPABASE_ANON_KEY) are missing in process.env. " +
    "Please ensure they are set in your environment configuration. Auth will be disabled."
  );
}

/**
 * We provide placeholder strings if the environment variables are missing.
 * This prevents the Supabase client from throwing a "url is required" error 
 * during the initial module load, allowing the rest of the app to initialize.
 */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-url-set-your-env-vars.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);
