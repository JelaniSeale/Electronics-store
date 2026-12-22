"use client";

import Image from "next/image";
import { useState } from "react";
import { Cpu, Disc3, Gamepad2, Headphones, Keyboard, Monitor, Mouse, Smartphone, Speaker, HardDrive, Cable, PcCase, Package } from "lucide-react";

const icons: Record<string, typeof Package> = {
  consoles: Gamepad2, phones: Smartphone, "gaming-pcs": PcCase, games: Disc3,
  "Gaming monitors": Monitor, Keyboards: Keyboard, "Gaming mice": Mouse, Headsets: Headphones,
  Controllers: Gamepad2, Speakers: Speaker, SSDs: HardDrive, "Storage devices": HardDrive,
  "Computer components": Cpu, Chargers: Cable, Cables: Cable,
};

type Props = { src?: string | null; name: string; type?: string; sizes?: string; priority?: boolean };

/** Fills its (relative, sized) parent. Shows a labelled placeholder until a photo is added. */
export default function ProductImage({ src, name, type = "", sizes = "(max-width: 640px) 50vw, 25vw", priority }: Props) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src || failed === src) {
    const Icon = icons[type] ?? Package;
    return (
      <div role="img" aria-label={`${name}: photo coming soon`} className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-100 p-3 text-center text-neutral-400">
        <Icon className="size-1/3 max-h-24" strokeWidth={1} />
        {!sizes.endsWith("px") && <span className="text-[11px] font-medium uppercase tracking-wider">Photo coming soon</span>}
      </div>
    );
  }
  // Photos on other hosts are served directly, so any URL saved in the admin works.
  const optimise = src.startsWith("/") || src.includes(".supabase.co/storage/");
  return (
    <Image src={src} alt={name} fill sizes={sizes} priority={priority} unoptimized={!optimise}
      className="object-contain p-4" onError={() => setFailed(src)} />
  );
}
