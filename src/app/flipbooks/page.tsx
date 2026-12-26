import type { Metadata } from "next";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { FlipbooksHero } from "@/components/flipbooks/hero";
import { FlipbooksProblem } from "@/components/flipbooks/problem";
import { TheShift } from "@/components/flipbooks/the-shift";
import { FlipbooksHowItWorks } from "@/components/flipbooks/how-it-works";
import { FlipbooksProof } from "@/components/flipbooks/proof";
import { FlipbooksWhoItsFor } from "@/components/flipbooks/who-its-for";
import { FlipbooksWhatYouGet } from "@/components/flipbooks/what-you-get";
import { FlipbooksFaq } from "@/components/flipbooks/faq";
import { FlipbooksFinalCta } from "@/components/flipbooks/final-cta";
import { flipbookFaqs } from "@/lib/flipbook-faqs";

export const metadata: Metadata = {
  title: "Flipbooks: turn any book into interactive learning | AppletPod",
  description:
    "Reading creates the illusion of learning. Flipbooks take the book you already have and add an interactive layer, so the same page talks back, checks understanding, and makes students practice. Your first live page back in 24 hours.",
  alternates: {
    canonical: "https://appletpod.com/flipbooks",
  },
  openGraph: {
    title: "Flipbooks: turn any book into interactive learning | AppletPod",
    description:
      "Your existing book, with an interactive layer, so students actually learn it instead of just reading it.",
    url: "https://appletpod.com/flipbooks",
    siteName: "AppletPod",
    type: "website",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: flipbookFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function FlipbooksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>
        <FlipbooksHero />
        <FlipbooksProblem />
        <TheShift />
        <FlipbooksHowItWorks />
        <FlipbooksProof />
        <FlipbooksWhoItsFor />
        <FlipbooksWhatYouGet />
        <FlipbooksFaq />
        <FlipbooksFinalCta />
      </main>
      <Footer />
    </>
  );
}
