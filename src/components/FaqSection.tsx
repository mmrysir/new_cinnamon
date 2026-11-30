import { SPA_PROFILE } from "@/data/spaProfile";

const FAQS = [
  {
    question: "Do I need an appointment at Mnarani cinnamon spa?",
    answer: `Yes, appointments are required. You can reach us by phone at ${SPA_PROFILE.phoneDisplay} (${SPA_PROFILE.phoneLocal}), on WhatsApp, or through our booking options.`,
  },
  {
    question: "What are your opening hours?",
    answer: `We are open ${SPA_PROFILE.hoursText}.`,
  },
  {
    question: "Where are you located and which areas do you serve?",
    answer: `We are in ${SPA_PROFILE.address} and serve holidaymakers in Nungwi and across Zanzibar Island, Tanzania.`,
  },
  {
    question: "What spa and beauty services do you offer?",
    answer: `Our services include ${SPA_PROFILE.services.join(", ")}.`,
  },
  {
    question: "Do you publish a separate menu or price list online?",
    answer:
      "We do not currently have a separate menu or price list published online—please contact us directly to ask about options and friendly pricing for your stay.",
  },
  {
    question: "Is the spa wheelchair accessible and what facilities are available?",
    answer:
      "We are a women-owned spa offering onsite services, a restroom, wheelchair-accessible seating, and a wheelchair-accessible restroom.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="mx-auto max-w-3xl py-12">
      <h2 id="faq-heading">Frequently Asked Questions</h2>
      <div className="mt-6 space-y-4">
        {FAQS.map((item) => (
          <details key={item.question} className="rounded-lg border p-4">
            <summary className="cursor-pointer font-medium">{item.question}</summary>
            <p className="mt-2">{item.answer}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
