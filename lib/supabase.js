import { createClient } from '@supabase/supabase-js';

// Centralized Supabase config
const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || 'https://sdwxenxxqqhbsmhvivmn.supabase.co',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkd3hlbnh4cXFoYnNtaHZpdm1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0MDg3NDEsImV4cCI6MjA3MDk4NDc0MX0.qEt1V6u8HYS1AXFc1A3goNFiH27Y4btuwyTPAU1X0tQ',
  serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkd3hlbnh4cXFoYnNtaHZpdm1uIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTQwODc0MSwiZXhwIjoyMDcwOTg0NzQxfQ.g1pVYfA4naQmGGmVaIY05Xl21-HyF-QHVwjYhhXuwxE', // Optional
};

// Check for missing keys
if (!supabaseConfig.url || !supabaseConfig.anonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Main Supabase client for general (client-side) use
export const supabase = createClient(supabaseConfig.url, supabaseConfig.anonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Admin Supabase client (server-side only)
export const supabaseAdmin = supabaseConfig.serviceKey
  ? createClient(supabaseConfig.url, supabaseConfig.serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : supabase; // fallback if no service key

// Factory function for creating new Supabase clients dynamically
export const createClientSupabase = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || supabaseConfig.url,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || supabaseConfig.anonKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
};
