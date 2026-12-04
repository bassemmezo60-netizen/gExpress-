import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://' + 'qxqlmsyxrtyktnwhpivg.supabase.co';
const supabaseAnonKey = 'sb_publishable_8HFNdWcceULNbJ8VNrhe1w_qdWenP6o';
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  : null;
