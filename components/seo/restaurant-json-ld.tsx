export function RestaurantJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Gibran & Co.",
    description:
      "Gibran & Co. is a modern Lebanese deli and all-day dining restaurant in Lulu Island, Abu Dhabi, built around warm bread, strong coffee, and generous Levantine hospitality.",
    url: "https://gibranandco.ae",
    image: "https://gibranandco.ae/images/hero.png",
    logo: "https://gibranandco.ae/images/logo.png",
    telephone: "+971568763616",
    servesCuisine: ["Lebanese", "Levantine", "Modern Mediterranean"],
    priceRange: "$$",
    acceptsReservations: "True",
    hasMenu: "https://gibranandco.ae/menu",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lulu Island",
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "23:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
