import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Notraz website.",
};

const sections: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing and using this website, you agree to the following terms and conditions. If you do not agree, please stop using this website.",
    ],
  },
  {
    title: "About the Service",
    paragraphs: [
      "This website is a product catalog for Notraz. Purchases are made through our official Shopee store, not directly on this website.",
    ],
  },
  {
    title: "Product, Pricing, and Stock Information",
    paragraphs: [
      "We strive to provide accurate information. Product colors may appear differently on different screens. The prices and stock availability shown on the Shopee product page are the ones that apply, and we may update information on this website at any time.",
    ],
  },
  {
    title: "Purchases, Payments, Shipping, and Returns",
    paragraphs: [
      "All of these processes are subject to Shopee’s terms and policies. For assistance, contact our team and include your order number.",
    ],
  },
  {
    title: "Intellectual Property Rights",
    paragraphs: [
      "The logos, names, photographs, designs, and content on this website belong to Notraz. You may not copy, distribute, or use them for commercial purposes without our written permission.",
    ],
  },
  {
    title: "Prohibited Use",
    list: [
      "Scraping or automatically collecting website data in a way that places excessive load on the service.",
      "Attempting to access restricted areas, including the admin panel, without authorization.",
      "Disrupting, damaging, or misusing the website or related services.",
    ],
  },
  {
    title: "Third-Party Links",
    paragraphs: [
      "This website contains links to third-party services. We are not responsible for the content or policies of those services.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "This website is provided “as is.” To the extent permitted by law, Notraz is not liable for losses arising from the use of this website or service unavailability.",
    ],
  },
  {
    title: "Changes to These Terms",
    paragraphs: [
      "We may update these terms from time to time. Continued use of the website after an update means you accept the latest version.",
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      "These terms are governed by the laws of the Republic of Indonesia.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `Questions about these terms can be submitted through the Contact page${
        site.email ? ` or by email at ${site.email}` : ""
      }.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <LegalDocument
        updated="29 November 2026"
        intro="These terms and conditions govern your use of the Notraz website. Please read them before using the website."
        sections={sections}
      />
    </>
  );
}