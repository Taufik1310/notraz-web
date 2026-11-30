"use client";

import Link from "next/link";
import { useRef } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/api";

export default function NewDropSection({ products }: { products: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!products.length) return null;

  return (
    <section className="pt-20">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-bold uppercase tracking-tight md:text-4xl">
            New Drop
          </h2>
          <Link href="/shop" className="text-sm underline underline-offset-4">
            View all
          </Link>
        </div>
      </div>

      {/* Mobile: horizontal scroll, each card = 75vw */}
      <div
        ref={scrollRef}
        className="
          flex gap-4 overflow-x-auto px-4 pb-4
          scrollbar-none [&::-webkit-scrollbar]:hidden
          snap-x snap-mandatory
          md:mx-auto md:max-w-7xl md:grid md:grid-cols-4 md:overflow-visible md:gap-x-4 md:gap-y-10 md:pb-0 md:snap-none
        "
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="
              w-[75vw] shrink-0 snap-start
              md:w-auto md:shrink md:snap-align-none
            "
          >
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
