"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured, siteUrl } from "@/lib/config";
import { userClient } from "@/lib/supabase/server";

const to = (message: string): never => redirect(`/account?message=${encodeURIComponent(message)}`);

export async function signIn(form: FormData) {
  if (!isSupabaseConfigured) to("Accounts need Supabase to be connected.");
  const { error } = await (await userClient()).auth.signInWithPassword({
    email: String(form.get("email")), password: String(form.get("password")),
  });
  if (error) to("Email or password is incorrect, or your email is not yet confirmed.");
  redirect("/account");
}

export async function signUp(form: FormData) {
  if (!isSupabaseConfigured) to("Accounts need Supabase to be connected.");
  const password = String(form.get("password"));
  if (password.length < 8) to("Use a password of at least 8 characters.");
  const { error } = await (await userClient()).auth.signUp({
    email: String(form.get("email")), password,
    options: { data: { full_name: String(form.get("name")).slice(0, 100) }, emailRedirectTo: `${siteUrl}/auth/confirm` },
  });
  if (error) to("We could not create that account. Please try again.");
  to("Check your email to confirm your account, then sign in.");
}

export async function signOut() {
  await (await userClient()).auth.signOut();
  redirect("/account");
}
