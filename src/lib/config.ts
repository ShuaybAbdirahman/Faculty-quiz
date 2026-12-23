// NOTE: The Supabase URL and publishable (anon) key below are intentionally
// public: they are shipped to every visitor's browser by design and are
// protected by Row Level Security plus SECURITY DEFINER RPC functions on the
// server (see backend/readme.md). Never put a service_role key or any secret
// here. The fallback values exist so the GitHub Pages build works without
// CI secrets; override with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY when
// deploying elsewhere.
export const supabaseUrl: string =
  import.meta.env.VITE_SUPABASE_URL || "https://dmwhyltkdjvnehyhtjak.supabase.co";

export const supabaseAnonKey: string =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_KJ3maGBUGCpUEn7vA464Ug_xUzJqGfU";

export const backendEnabled: boolean = Boolean(supabaseUrl && supabaseAnonKey);

export function supaHeaders(): Record<string, string> {
  const h: Record<string, string> = {
    apikey: supabaseAnonKey,
    "Content-Type": "application/json",
  };
  if (!supabaseAnonKey.startsWith("sb_")) {
    h["Authorization"] = `Bearer ${supabaseAnonKey}`;
  }
  return h;
}
