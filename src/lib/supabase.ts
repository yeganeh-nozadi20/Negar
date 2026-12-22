import 'server-only';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedAdminClient: SupabaseClient | null = null;

function getSupabaseUrl(): string {
  return (
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    ''
  );
}

function getSupabaseSecretKey(): string {
  return (
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    ''
  );
}

/**
 * The application stores use a privileged server-side client.
 * A publishable/anon key must never be treated as an admin credential.
 */
export function isSupabaseConfigured(): boolean {
  const url = getSupabaseUrl();
  const secretKey = getSupabaseSecretKey();

  return Boolean(url && secretKey && !secretKey.startsWith('sb_publishable_'));
}

/**
 * Create a server-only Supabase client for trusted backend operations.
 * The secret key is never read from a NEXT_PUBLIC_ variable or bundled into
 * client-side code.
 */
export function getSupabaseAdmin(): SupabaseClient {
  const url = getSupabaseUrl();
  const secretKey = getSupabaseSecretKey();

  if (!url) {
    throw new Error(
      'Supabase is not configured. Set SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL.',
    );
  }

  if (!secretKey || secretKey.startsWith('sb_publishable_')) {
    throw new Error(
      'A server-only Supabase credential is required. Set SUPABASE_SECRET_KEY.',
    );
  }

  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url, secretKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }

  return cachedAdminClient;
}
