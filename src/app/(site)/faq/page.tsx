import Link from "next/link";
import Accordion from "@/components/Accordion";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about shopping with Notraz.",
};

const groups = [
  {
    title: "Orders & Payments",
    items: [
      [
        "How can I buy Notraz products?",
        "Choose a product, color, and size on the product detail page, then click “Buy on Shopee”. You’ll be redirected to our official Shopee store to complete your purchase.",
      ],
      [
        "Why can’t I check out directly on the website?",
        "Our website currently serves as a product catalog. All transactions take place on Shopee, so payments and shipping are handled through Shopee.",
      ],
      [
        "What payment methods are available?",
        "Payment methods are those offered by Shopee at checkout.",
      ],
    ],
  },
  {
    title: "Products & Sizing",
    items: [
      [
        "Does the website always show the same stock as Shopee?",
        "Website stock is updated manually by our team, so there may be brief differences. The availability shown on Shopee’s product page is final.",
      ],
      [
        "How do I choose the right size?",
        "Check the product description and specifications. If you’re still unsure, contact our team using the “Ask Us” button on the product page or via WhatsApp.",
      ],
      [
        "Will sold-out products be restocked?",
        "Follow Notraz on Instagram and TikTok for the latest drop and restock updates.",
      ],
    ],
  },
  {
    title: "Shipping & Returns",
    items: [
      [
        "How long does shipping take?",
        "Available couriers and estimated delivery dates are shown at Shopee checkout.",
      ],
      [
        "What if there’s an issue with my order or I want to exchange or return an item?",
        "Returns are subject to Shopee’s policies. For assistance, contact our team and include your order number.",
      ],
    ],
  },
  {
    title: "Collaborations",
    items: [
      [
        "Is Notraz open to collaborations?",
        "Yes. We welcome collaborations with artists, brands, and communities. Send us your idea through the Contact page and select “Collaboration” as the topic.",
      ],
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    }))
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions">
        Quick answers to common questions about shopping with Notraz.
      </PageHero>

      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        {groups.map((g) => (
          <Reveal key={g.title} className="mb-12">
            <h2 className="mb-2 font-heading text-xl font-bold uppercase">
              {g.title}
            </h2>
            <div className="border-t border-steel/15">
              {g.items.map(([q, a]) => (
                <Accordion key={q} title={q}>
                  <p>{a}</p>
                </Accordion>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal className="border border-steel/20 p-6 text-center">
          <p className="font-heading text-xl font-bold uppercase">
            Still have questions?
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-block bg-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-paper transition hover:bg-steel"
          >
            Contact Us
          </Link>
        </Reveal>
      </div>
    </>
  );
}