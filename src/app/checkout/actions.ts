"use server";

import { getProducts, getSettings } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/config";
import { normalisePhone, purchasable, salePrice } from "@/lib/format";
import { adminClient } from "@/lib/supabase/admin";
import { userClient } from "@/lib/supabase/server";
import type { Order, PaymentMethod } from "@/lib/types";

type Input = {
  fullName: string; email: string; phone: string; address: string; city: string; notes: string;
  deliveryId: string; method: PaymentMethod;
  items: { id: string; quantity: number }[];
};

type Result = { error: string } | { redirect: string } | { demoOrder: Order };

export async function placeOrder(input: Input): Promise<Result> {
  // Server actions are public endpoints: validate everything.
  const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const settings = await getSettings();
  const delivery = settings.delivery.find((d) => d.id === input?.deliveryId && d.enabled);
  const fullName = text(input?.fullName, 100);
  const email = text(input?.email, 200).toLowerCase();
  const phone = normalisePhone(text(input?.phone, 30));
  const address = text(input?.address, 300);
  const city = text(input?.city, 100);
  const method = input?.method;

  if (fullName.length < 2) return { error: "Enter your full name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email address." };
  if (!phone) return { error: "Enter a Trinidad and Tobago phone number, e.g. (868) 555-1234." };
  if (!delivery) return { error: "Choose a delivery option." };
  if (delivery.id !== "pickup" && (!address || !city)) return { error: "Enter your delivery address and town." };
  if (!(["card", "bank", "cod"] as const).includes(method) || !settings.payments[method]) return { error: "Choose a payment method." };
  if (!Array.isArray(input.items) || !input.items.length || input.items.length > 50) return { error: "Your cart is empty." };
  const items = input.items.map((i) => ({ id: String(i.id), quantity: Math.floor(Number(i.quantity)) }));
  if (items.some((i) => !(i.quantity >= 1 && i.quantity <= 99))) return { error: "Check the quantities in your cart." };

  const order = {
    full_name: fullName, email, phone, address: address || null, city: city || null,
    notes: text(input.notes, 500) || null, delivery_label: delivery.label, delivery_cents: delivery.feeCents,
    payment_method: method, is_test: method === "card", // no card provider is connected yet
  };

  if (!isSupabaseConfigured) {
    const products = await getProducts();
    const order_items: Order["order_items"] = [];
    for (const item of items) {
      const p = products.find((x) => x.id === item.id);
      if (!p || item.quantity > purchasable(p)) return { error: "An item in your cart is no longer available in that quantity." };
      order_items.push({ name: p.name, image: p.images[0] ?? null, unit_cents: salePrice(p), original_unit_cents: p.priceCents, quantity: item.quantity });
    }
    const subtotal = order_items.reduce((n, i) => n + i.unit_cents * i.quantity, 0);
    return {
      demoOrder: {
        ...order, id: "demo", access_token: "demo", order_number: `DEMO-${Date.now().toString().slice(-6)}`,
        payment_status: order.is_test ? "simulated" : "unpaid", status: "pending",
        subtotal_cents: subtotal, total_cents: subtotal + delivery.feeCents,
        created_at: new Date().toISOString(), order_items,
      },
    };
  }

  const { data: auth } = await (await userClient()).auth.getUser();
  const { data, error } = await adminClient().rpc("place_order", { p: { ...order, customer_id: auth.user?.id ?? "", items } });
  if (error) {
    console.error("place_order failed:", error.message);
    // P0001 is raised deliberately by place_order with a customer-safe message.
    return { error: error.code === "P0001" ? error.message : "We could not place your order. Please try again." };
  }
  return { redirect: `/order/${data.access_token}` };
}
