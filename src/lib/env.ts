import Constants from "expo-constants";

type PublicEnv = {
  supabaseUrl: string;
  supabaseAnonKey: string;
  catalogProvider: "open_food_facts" | undefined;
  catalogApiBaseUrl: string;
  catalogApiKey: string;
  appEnv: "development" | "preview" | "production";
  useLocalSeed: boolean;
};

const extra = Constants.expoConfig?.extra ?? {};

export const env: PublicEnv = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? String(extra.supabaseUrl ?? ""),
  supabaseAnonKey:
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? String(extra.supabaseAnonKey ?? ""),
  catalogProvider:
    (process.env.EXPO_PUBLIC_CATALOG_PROVIDER ??
      String(extra.catalogProvider ?? "")) === "open_food_facts"
      ? "open_food_facts"
      : undefined,
  catalogApiBaseUrl:
    process.env.EXPO_PUBLIC_CATALOG_API_BASE_URL ?? String(extra.catalogApiBaseUrl ?? ""),
  catalogApiKey:
    process.env.EXPO_PUBLIC_CATALOG_API_KEY ?? String(extra.catalogApiKey ?? ""),
  appEnv:
    (process.env.EXPO_PUBLIC_APP_ENV as PublicEnv["appEnv"] | undefined) ??
    "development",
  useLocalSeed: process.env.EXPO_PUBLIC_USE_LOCAL_SEED === "true"
};

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);
export const isCatalogApiEnabled = Boolean(env.catalogProvider);
