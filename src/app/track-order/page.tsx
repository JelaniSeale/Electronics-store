import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/config";
import { adminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Track order" };

async function find(form: FormData) {
  "use server";
  if (!isSupabaseConfigured) redirect("/track-order?missing=1");
  const { data } = await adminClient().from("orders").select("access_token")
    .eq("order_number", String(form.get("number") ?? "").trim().toUpperCase().slice(0, 20))
    .eq("email", String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200))
    .maybeSingle();
  redirect(data ? `/order/${data.access_token}` : "/track-order?missing=1");
}

export default async function TrackOrder({ searchParams }: { searchParams: Promise<{ missing?: string }> }) {
  const { missing } = await searchParams;
  return (
    <div className="wrap max-w-md py-12">
      <h1 className="heading">Track your order</h1>
      <form action={find} className="panel mt-6 space-y-3">
        <label className="label">Order reference<input name="number" required placeholder="TT-100001" className="field" /></label>
        <label className="label">Email used on the order<input name="email" type="email" required className="field" /></label>
        {missing && <p role="alert" className="text-sm text-red-700">We could not find that order.{!isSupabaseConfigured && " Demo orders are not saved."}</p>}
        <button className="btn btn-dark w-full">Find order</button>
      </form>
    </div>
  );
}
