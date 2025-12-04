import { createClient } from '@supabase/supabase-js';

// In Vite apps environment variables exposed to the client must be prefixed with VITE_
// We cast `import.meta` as any to avoid requiring Vite-specific TS types in this repo.
const _env = (import.meta as any).env ?? {};
const SUPABASE_URL = (_env.VITE_SUPABASE_URL ?? '') as string;
const SUPABASE_ANON_KEY = (_env.VITE_SUPABASE_ANON_KEY ?? '') as string;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
	throw new Error(
		'Missing environment variables VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.\n' +
			'Add them to a .env file at the project root (see README).'
	);
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
