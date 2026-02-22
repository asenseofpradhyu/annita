"use client";

import { type ReactNode } from "react";

export default function MarqueeRow({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="flex flex-nowrap animate-marquee gap-6">
        {children}
        {children}
      </div>
    </div>
  );
}
