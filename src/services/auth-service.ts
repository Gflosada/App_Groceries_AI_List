import { getSupabase } from "@/lib/supabase";
import type { SignInForm, SignUpForm } from "@/features/auth/auth-schemas";

export async function signInWithEmail(values: SignInForm) {
  const { data, error } = await getSupabase().auth.signInWithPassword(values);
  if (error) throw error;
  return data;
}

export async function signUpWithEmail(values: SignUpForm) {
  const { data, error } = await getSupabase().auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        full_name: values.fullName
      }
    }
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await getSupabase().auth.signOut();
  if (error) throw error;
}
