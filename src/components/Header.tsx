"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { categories } from "@/lib/types";
import { useStore } from "./StoreProvider";

const links = [...categories.map((c) => ({ href: c.path, label: c.name })), { href: "/deals", label: "Deals" }];

function SearchForm({ className }: { className?: string }) {
  return (
    <form action="/search" role="search" className={`relative ${className ?? ""}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
      <input name="q" type="search" aria-label="Search products" placeholder="Search products" className="w-full rounded-full bg-neutral-100 py-2 pl-9 pr-3 text-sm" />
    </form>
  );
}

export default function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { count } = useStore();
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="wrap flex h-16 items-center gap-3">
        <button type="button" className="cursor-pointer p-1 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <Link href="/" className="truncate text-lg font-bold tracking-tight">{name}</Link>
        <nav aria-label="Main" className="ml-6 hidden gap-5 text-sm lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} className="text-neutral-600 hover:text-black aria-[current=page]:font-semibold aria-[current=page]:text-black">{l.label}</Link>
          ))}
        </nav>
        <SearchForm className="ml-auto hidden w-56 md:block" />
        <div className="ml-auto flex items-center md:ml-0">
          <Link href="/wishlist" aria-label="Wishlist" className="p-2"><Heart className="size-5" /></Link>
          <Link href="/account" aria-label="Account" className="p-2"><User className="size-5" /></Link>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative p-2">
            <ShoppingBag className="size-5" />
            {count > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-bold text-white">{count}</span>}
          </Link>
        </div>
      </div>
      {open && (
        // Any click on a link closes the menu.
        <nav aria-label="Mobile" className="wrap border-t border-neutral-200 py-3 lg:hidden" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          <SearchForm className="mb-2 md:hidden" />
          {[...links, { href: "/track-order", label: "Track order" }, { href: "/contact", label: "Contact" }].map((l) => (
            <Link key={l.href} href={l.href} className="block py-2.5 font-medium">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
