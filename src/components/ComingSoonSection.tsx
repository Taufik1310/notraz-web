
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { getComingSoon, type ComingSoonItem } from "@/lib/api";

function ComingSoonCard({ item }: { item: ComingSoonItem }) {
  const image = item.images?.[0]?.url;

  const dropDate = item.drop_date
    ? new Date(`${item.drop_date}T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Coming Soon";

  return (
    <Link href={`/shop/${item.slug}`} className="group flex flex-col">
      <div className="relative aspect-4/5 overflow-hidden bg-steel">
        {image ? (
          <Image
            src={image}
            alt={item.name}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 75vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl font-bold tracking-widest text-paper/20">
              ?
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-ink/80 py-2 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-paper backdrop-blur-sm">
          {dropDate}
        </div>
      </div>

      <div className="mt-3">
        <h3 className="truncate text-sm font-semibold uppercase tracking-wide text-steel/60">
          {item.name}
        </h3>
      </div>
    </Link>
  );
}

export default function ComingSoonSection() {
  const [items, setItems] = useState<ComingSoonItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getComingSoon()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((error) => {
        console.error("Failed to load Coming Soon:", error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || items.length === 0) return null;

  return (
    <section className="pt-20">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-steel/50">
              Next
            </p>
            <h2 className="text-3xl font-bold uppercase tracking-tight md:text-4xl">
              Coming Soon
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-steel/40">
            Stay tuned
          </span>
        </Reveal>
      </div>

      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden md:mx-auto md:grid md:max-w-7xl md:grid-cols-4 md:overflow-visible md:gap-x-4 md:gap-y-10 md:pb-0 md:snap-none">
        {items.map((item) => (
          <div
            key={item.id}
            className="w-[75vw] shrink-0 snap-start md:w-auto md:shrink md:snap-align-none"
          >
            <ComingSoonCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
