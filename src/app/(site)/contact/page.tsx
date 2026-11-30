import { Suspense } from "react";
import {
  FaBagShopping,
  FaEnvelope,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";

import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Connect with Notraz on WhatsApp, Instagram, TikTok, or Shopee.",
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;

  const channels = [
    {
      label: "WhatsApp",
      value: "Chat with our team",
      href: `https://wa.me/${site.whatsapp}`,
      icon: <FaWhatsapp />,
    },
    {
      label: "Instagram",
      value: "Drop and lookbook updates",
      href: site.instagram,
      icon: <FaInstagram />,
    },
    {
      label: "TikTok",
      value: "Content and behind-the-scenes",
      href: site.tiktok,
      icon: <FaTiktok />,
    },
    {
      label: "Shopee",
      value: "Official Notraz Store",
      href: site.shopee,
      icon: <FaBagShopping />,
    },
    ...(site.email
      ? [
          {
            label: "Email",
            value: site.email,
            href: `mailto:${site.email}`,
            icon: <FaEnvelope />,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Contact Us">
        Have questions about our products, an order, or a collaboration idea? We’re here to help.
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-12 md:py-20">
        <div className="space-y-3 md:col-span-5">
          {channels.map((channel, index) => (
            <Reveal key={channel.label} delay={index * 0.05}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-steel/20 p-4 transition hover:border-ink hover:bg-ink hover:text-paper"
              >
                <span className="text-2xl">{channel.icon}</span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold uppercase tracking-wider">
                    {channel.label}
                  </span>
                  <span className="block truncate text-sm text-steel/60 group-hover:text-paper/60">
                    {channel.value}
                  </span>
                </span>

                <span aria-hidden>↗</span>
              </a>
            </Reveal>
          ))}

          <div className="border border-steel/20 p-4 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider">
              Location
            </p>
            <p className="mt-1 text-steel">{site.address}</p>

            <p className="mt-4 text-xs font-bold uppercase tracking-wider">
              Support Hours
            </p>
            <p className="mt-1 text-steel">{site.hours}</p>
          </div>
        </div>

        <Reveal className="md:col-span-7">
          <div className="border border-steel/20 bg-white p-6 md:p-8">
            <h2 className="mb-6 font-heading text-2xl font-bold uppercase">
              Send Message
            </h2>
            <ContactForm defaultTopic={topic} />
          </div>
        </Reveal>
      </div>
    </>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}