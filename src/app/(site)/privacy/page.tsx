import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "Notraz website privacy policy.",
};

const contact = `Contact us through the Contact page or via our WhatsApp support${
  site.email ? `, or email us at ${site.email}` : ""
}.`;

const sections: LegalSection[] = [
  {
    title: "Information We Collect",
    paragraphs: [
      "This website does not offer customer accounts. The information we may receive is limited to:",
    ],
    list: [
      "Technical visit information, such as device type, browser, and pages viewed, recorded in server or hosting-provider logs.",
      "Records of “Buy on Shopee” button clicks, including the selected product and variant and the time of the click. These records do not include your name, contact details, or personal identity.",
      "Information you voluntarily provide through the contact form or WhatsApp, such as your name and message.",
    ],
  },
  {
    title: "Cookies and Local Storage",
    paragraphs: [
      "As of this policy update, the public website does not use advertising-tracking cookies. Browser local storage is only used in the admin panel to maintain administrator login sessions.",
    ],
  },
  {
    title: "How We Use Information",
    list: [
      "To understand which products visitors are interested in so we can improve our catalog and stock information.",
      "To respond to questions, support requests, and collaboration inquiries.",
      "To maintain the security and proper operation of the website.",
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      "This website links to Shopee, WhatsApp, Instagram, and TikTok. When you visit these services, your information is processed under each provider’s privacy policy, and we do not control their practices. We also use hosting and image-storage providers to operate this website.",
    ],
  },
  {
    title: "Data Storage and Security",
    paragraphs: [
      "Click data is stored on our servers and can only be accessed by authorized administrators. We apply reasonable security measures, but no system is entirely risk-free.",
    ],
  },
  {
    title: "Your Rights",
    paragraphs: [
      "Under Indonesian Law No. 27 of 2022 on Personal Data Protection, you may request access to, correction of, or deletion of personal information you have provided to us. " +
        contact,
    ],
  },
  {
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this policy from time to time. The latest version and its update date will always be available on this page.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [contact],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <LegalDocument
        updated="29 November 2026"
        intro="Notraz respects visitor privacy. This policy explains what information we collect when you use this website and how that information is used."
        sections={sections}
      />
    </>
  );
}