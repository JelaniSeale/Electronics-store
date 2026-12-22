import "server-only";
import { notFound, redirect } from "next/navigation";
import { isSupabaseConfigured } from "./config";
import { adminClient } from "./supabase/admin";
import { userClient } from "./supabase/server";

/**
 * Call at the top of every admin page and action.
 * In demo mode (no database) the dashboard is a read-only preview of sample data.
 */
export async function requireAdmin() {
  if (!isSupabaseConfigured) return { demo: true as const };
  const { data } = await (await userClient()).auth.getUser();
  if (!data.user) redirect("/account?message=Sign%20in%20with%20your%20admin%20account.");
  const { data: admin } = await adminClient().from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!admin) notFound();
  return { demo: false as const };
}

export async function requireAdminWrite() {
  if ((await requireAdmin()).demo) throw new Error("The demo dashboard is read-only.");
  return adminClient();
}
