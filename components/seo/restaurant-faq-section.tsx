const FAQ_ITEMS = [
  {
    question: "What is Gibran & Co. on Lulu Island, Abu Dhabi?",
    answer:
      "Gibran & Co. is a modern Lebanese deli and all-day dining restaurant located on Lulu Island, Abu Dhabi, managed by Platinum Hospitality Management. It is built around an open kitchen, warm freshly baked bread, strong Lebanese coffee, and generous hospitality.",
  },
  {
    question: "What dishes, mezza, and drinks does Gibran & Co. serve?",
    answer:
      "The menu brings together traditional Lebanese favourites and contemporary deli-style dishes, including freshly baked manakish, cold and hot mezza (hummus, fattoush, arayes), charcoal-grilled meats and platters, wraps, burgers, desserts like baklava with ashta, and strong Lebanese coffee.",
  },
  {
    question: "Where is Gibran & Co. located and what are the opening hours?",
    answer:
      "Gibran & Co. is located on Lulu Island, Abu Dhabi, UAE, and is open daily from 12:00 PM to 11:00 PM.",
  },
  {
    question: "How can I reserve a table at Gibran & Co.?",
    answer:
      "You can reserve a table online at gibranandco.ae/reservation or contact our guest concierge directly via WhatsApp or telephone at +971 56 876 3616.",
  },
] as const;

export function RestaurantFaqSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="relative border-t border-[#ECE7DC] bg-[#F6F2E8]/50 py-16 lg:py-24 px-6 sm:px-8 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <span className="eyebrow !text-warmGold block">Guest Guide</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-oliveDark">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="rounded-2xl border border-[#ECE7DC] bg-[#FAF7F0] p-6 shadow-xs"
            >
              <h3 className="font-serif text-lg sm:text-xl font-medium text-oliveDark">
                {item.question}
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-oliveMuted">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
