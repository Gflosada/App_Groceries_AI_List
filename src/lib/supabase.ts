import "react-native-url-polyfill/auto";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { env, isSupabaseConfigured } from "./env";
import { secureAuthStorage } from "@/lib/local-storage";
import type { Database } from "@/types/database";

const supabaseAuthStorage = {
  getItem: (key: string) => secureAuthStorage.getItem(key) as Promise<string | null>,
  setItem: async (key: string, value: string) => {
    await secureAuthStorage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    await secureAuthStorage.removeItem(key);
  }
};

let client: SupabaseClient<Database> | null = null;

export function getSupabase(): SupabaseClient<Database> {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.");
  }

  client ??= createClient<Database>(env.supabaseUrl!, env.supabaseAnonKey!, {
    auth: {
      storage: supabaseAuthStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false
    }
  });

  return client;
}
