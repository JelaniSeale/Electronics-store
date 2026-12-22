import "server-only";
import { adminClient } from "./supabase/admin";
import type { Order } from "./types";

/** Call only after requireAdmin(). Returns up to the 1000 most recent orders. */
export async function getAllOrders(demo: boolean): Promise<Order[]> {
  if (demo) return [];
  const { data, error } = await adminClient().from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load orders: ${error.message}`);
  return data as Order[];
}
