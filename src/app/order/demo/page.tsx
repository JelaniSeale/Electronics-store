"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Receipt from "@/components/checkout/Receipt";
import type { Order } from "@/lib/types";

export default function DemoOrder() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => {
    try {
      setOrder(JSON.parse(sessionStorage.getItem("demoOrder") ?? "null"));
    } catch {
      setOrder(null);
    }
  }, []);
  return (
    <div className="wrap max-w-3xl py-10">
      <h1 className="heading">{order === null ? "No order to show" : "Order complete"}</h1>
      <p className="mt-2 text-neutral-500">This is a preview order. It was not saved or sent, and no payment was processed.</p>
      {order && <Receipt order={order} />}
      <Link href="/" className="btn btn-dark mt-6">Back to the store</Link>
    </div>
  );
}
