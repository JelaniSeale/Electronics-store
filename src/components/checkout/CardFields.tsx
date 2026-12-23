"use client";

import { CreditCard, Lock } from "lucide-react";

export type Card = { holder: string; number: string; expiry: string; cvv: string };
export const emptyCard: Card = { holder: "", number: "", expiry: "", cvv: "" };

export function brandOf(number: string) {
  if (/^4/.test(number)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(number)) return "Mastercard";
  if (/^3[47]/.test(number)) return "American Express";
  return "";
}

/**
 * Demo-only form validation. This does not verify a card, authorize a payment,
 * or validate a CVV. Card fields remain in browser memory and are never submitted.
 */
export function checkTestCard(c: Card) {
  const number = c.number.replace(/\s/g, "");
  if (c.holder.trim().length < 2) return "Enter the cardholder name.";
  if (!/^\d{12,19}$/.test(number)) return "Enter a dummy card number using 12–19 digits.";
  const m = /^(\d{2})\/(\d{2})$/.exec(c.expiry);
  if (!m || +m[1] < 1 || +m[1] > 12 || new Date(2000 + +m[2], +m[1]) <= new Date()) return "Enter a future expiry date as MM/YY.";
  if (!/^\d{3,4}$/.test(c.cvv)) return "Enter a 3- or 4-digit dummy security code.";
  return "";
}

/*
 * DEMO ONLY. These fields are held only in browser component state.
 * CheckoutForm intentionally excludes all Card values from the order request.
 * Never add PAN, expiry, cardholder name, or CVV to an API request or database.
 * A real payment integration must use a payment provider's hosted checkout/fields.
 */
export default function CardFields({ card, onChange }: { card: Card; onChange: (c: Card) => void }) {
  const digits = card.number.replace(/\s/g, "");
  const set = (key: keyof Card, value: string) => onChange({ ...card, [key]: value });
  return (
    <fieldset className="mt-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
      <legend className="sr-only">Card details (simulated payment)</legend>
      <p className="mb-3 rounded-lg bg-amber-100 px-3 py-2 text-xs font-medium text-amber-900">
        SIMULATED PAYMENT ONLY. Use dummy details, not a real payment card. No payment is processed and none of these card fields are saved.
      </p>
      <label className="label">Cardholder name
        <input className="field" autoComplete="off" value={card.holder} onChange={(e) => set("holder", e.target.value)} placeholder="Name on card" />
      </label>
      <label className="label mt-3">Card number
        <span className="relative block">
          <input className="field pr-32 tabular-nums" inputMode="numeric" autoComplete="off" value={card.number} placeholder="1234 5678 9012 3456"
            onChange={(e) => set("number", e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})(?=.)/g, "$1 "))} />
          <span className="pointer-events-none absolute right-3 top-1/2 mt-0.5 flex -translate-y-1/2 items-center gap-1 text-xs text-neutral-500">
            {brandOf(digits)} <CreditCard className="size-4" />
          </span>
        </span>
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="label">Expiry date
          <input className="field" inputMode="numeric" autoComplete="off" value={card.expiry} placeholder="MM/YY"
            onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); set("expiry", d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d); }} />
        </label>
        <label className="label">CVV
          <input className="field" type="password" inputMode="numeric" autoComplete="off" value={card.cvv} placeholder="123" onChange={(e) => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))} />
        </label>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-neutral-500"><Lock className="size-3" /> Fields stay in this browser only and are discarded after checkout.</p>
    </fieldset>
  );
}
