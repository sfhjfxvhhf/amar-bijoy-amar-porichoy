import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

let cleanUrl = "";
if (rawUrl) {
  try {
    cleanUrl = new URL(rawUrl).origin;
  } catch {
    cleanUrl = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
  }
}

export const supabase: SupabaseClient | null =
  cleanUrl && supabaseAnonKey
    ? createClient(cleanUrl, supabaseAnonKey)
    : null;