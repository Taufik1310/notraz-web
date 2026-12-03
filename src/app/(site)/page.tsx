import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import {
  getProducts,
  getPromotions,
  type Product,
} from "@/lib/api";
import { photoshoot } from "@/lib/site";
import PhotoCarousel from "@/components/PhotoCarousel";
import NewDropSection from "@/components/NewDropSection";
// import ComingSoonSection from "@/components/ComingSoonSection";

function FeaturedSection({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  if (!products.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-20">
      <Reveal className="mb-8 flex items-end justify-between">
        <h2 className="text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {title}
        </h2>
        <Link href="/shop" className="text-sm underline underline-offset-4">
          View all
        </Link>
      </Reveal>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.07}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default async function Home() {
  const [featured, latest, promos] = await Promise.all([
    getProducts("?featured=1&per_page=4"),
    getProducts("?per_page=8"),
    getPromotions(),
  ]);

  const promotions = promos[0];

  return (
    <>
      <Hero />

      <FeaturedSection title="Featured" products={featured.data} />

      {promotions && (
        <Reveal className="mx-auto mt-20 max-w-7xl px-4">
          <a
            href={promotions.link_url ?? "/shop"}
            className="block bg-ink px-6 py-14 text-center text-paper transition hover:bg-steel"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-paper/50">
              Promotion
            </p>

            <h2 className="mt-3 text-3xl font-bold uppercase md:text-5xl">
              {promotions.title}
            </h2>

            {promotions.description && (
              <p className="mt-3 text-paper/70">
                {promotions.description}
              </p>
            )}
          </a>
        </Reveal>
      )}

      <NewDropSection products={latest.data} />

      {/* <ComingSoonSection /> */}

      <PhotoCarousel images={photoshoot} />

      <Reveal className="mx-auto mt-24 max-w-3xl px-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-steel/60">
          About Notraz
        </p>

        <p className="mt-4 text-xl leading-relaxed md:text-2xl">
          A NEW BRAND TAKING OVER THE WORLD.<br />
          &quot;NOTRAZ 351 WORLD&quot;
        </p>

        <Link
          href="/about"
          className="mt-6 inline-block text-sm underline underline-offset-4"
        >
          Get to Know Notraz
        </Link>
      </Reveal>
    </>
  );
}