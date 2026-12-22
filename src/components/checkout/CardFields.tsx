"use client";

import { CreditCard, Lock } from "lucide-react";

export type Card = { holder: string; number: string; expiry: string; cvv: string };
export const emptyCard: Card = { holder: "", number: "", expiry: "", cvv: "" };

const TEST_OK = "4242424242424242";
const TEST_DECLINE = "4000000000000002";

export function brandOf(number: string) {
  if (/^4/.test(number)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(number)) return "Mastercard";
  if (/^3[47]/.test(number)) return "American Express";
  return "";
}

/** Returns an error message, or "" when the test card is accepted. */
export function checkTestCard(c: Card) {
  const number = c.number.replace(/\s/g, "");
  if (c.holder.trim().length < 2) return "Enter the cardholder name.";
  if (number !== TEST_OK && number !== TEST_DECLINE) return "Test mode: use 4242 4242 4242 4242. Do not enter a real card.";
  const m = /^(\d{2})\/(\d{2})$/.exec(c.expiry);
  if (!m || +m[1] < 1 || +m[1] > 12 || new Date(2000 + +m[2], +m[1]) <= new Date()) return "Enter a future expiry date as MM/YY.";
  if (!/^\d{3}$/.test(c.cvv)) return "Enter a 3-digit CVV.";
  if (number === TEST_DECLINE) return "Test payment declined. Try 4242 4242 4242 4242.";
  return "";
}

/*
 * TEST MODE ONLY. These inputs have no `name`, live only in this browser tab and are never
 * sent to the server. A developer adding a payment provider should REPLACE this component
 * with the provider's hosted page or hosted fields, not post these values anywhere.
 */
export default function CardFields({ card, onChange }: { card: Card; onChange: (c: Card) => void }) {
  const digits = card.number.replace(/\s/g, "");
  const set = (key: keyof Card, value: string) => onChange({ ...card, [key]: value });
  return (
    <fieldset className="mt-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
      <legend className="sr-only">Card details (test mode)</legend>
      <p className="mb-3 rounded-lg bg-amber-100 px-3 py-2 text-xs font-medium text-amber-900">
        TEST MODE. No money is taken. Do not enter a real card. Use 4242 4242 4242 4242, any future date and any 3 digits.
      </p>
      <label className="label">Cardholder name
        <input className="field" autoComplete="off" value={card.holder} onChange={(e) => set("holder", e.target.value)} placeholder="Name on card" />
      </label>
      <label className="label mt-3">Card number
        <span className="relative block">
          <input className="field pr-32 tabular-nums" inputMode="numeric" autoComplete="off" value={card.number} placeholder="1234 5678 9012 3456"
            onChange={(e) => set("number", e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})(?=.)/g, "$1 "))} />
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
          <input className="field" type="password" inputMode="numeric" autoComplete="off" value={card.cvv} placeholder="123" onChange={(e) => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 3))} />
        </label>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-neutral-500"><Lock className="size-3" /> What you type here is not sent or saved.</p>
    </fieldset>
  );
}
