import type { Metadata } from "next";
import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/config";
import { formatDate, formatTTD } from "@/lib/format";
import { userClient } from "@/lib/supabase/server";
import { signIn, signOut, signUp } from "./actions";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default async function Account({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const db = isSupabaseConfigured ? await userClient() : null;
  const user = db ? (await db.auth.getUser()).data.user : null;

  if (db && user) {
    const { data: orders } = await db.from("orders").select("order_number, access_token, status, total_cents, created_at").order("created_at", { ascending: false });
    return (
      <div className="wrap max-w-3xl py-10">
        <h1 className="heading">My account</h1>
        <p className="mt-2 text-neutral-500">{user.email}</p>
        <h2 className="mt-8 text-xl font-semibold">Order history</h2>
        <ul className="mt-3 space-y-2">
          {orders?.map((o) => (
            <li key={o.order_number}>
              <Link href={`/order/${o.access_token}`} className="panel flex flex-wrap justify-between gap-2 text-sm hover:border-neutral-900">
                <strong>{o.order_number}</strong><span>{formatDate(o.created_at)}</span><span className="capitalize">{o.status}</span><span>{formatTTD(o.total_cents)}</span>
              </Link>
            </li>
          ))}
          {!orders?.length && <li className="text-neutral-500">No orders yet.</li>}
        </ul>
        <form action={signOut}><button className="btn btn-light mt-8">Sign out</button></form>
      </div>
    );
  }

  const fields = (
    <>
      <label className="label">Email<input name="email" type="email" required autoComplete="email" className="field" /></label>
      <label className="label">Password<input name="password" type="password" required minLength={8} className="field" /></label>
    </>
  );
  return (
    <div className="wrap max-w-3xl py-12">
      <h1 className="heading">Sign in or register</h1>
      {!isSupabaseConfigured && <p className="mt-3 rounded-xl bg-amber-100 p-3 text-sm">Accounts are switched off in demo mode. Connect Supabase to enable them.</p>}
      {message && <p role="status" className="mt-3 rounded-xl bg-neutral-100 p-3 text-sm">{message}</p>}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <form action={signIn} className="panel space-y-3"><h2 className="font-semibold">Sign in</h2>{fields}<button className="btn btn-dark w-full">Sign in</button></form>
        <form action={signUp} className="panel space-y-3"><h2 className="font-semibold">Create account</h2>
          <label className="label">Full name<input name="name" required autoComplete="name" className="field" /></label>
          {fields}<button className="btn btn-light w-full">Register</button></form>
      </div>
    </div>
  );
}
