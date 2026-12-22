export function RestaurantJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Gibran & Co.",
    description:
      "Gibran & Co. is a modern Lebanese deli and all-day dining restaurant on Lulu Island, Abu Dhabi, built around warm bread, strong coffee, authentic mezza, charcoal grills, and generous Levantine hospitality.",
    url: "https://gibranandco.ae",
    image: "https://gibranandco.ae/images/hero.png",
    logo: "https://gibranandco.ae/images/logo.png",
    telephone: "+971568763616",
    email: "concierge@gibran.com",
    servesCuisine: ["Lebanese", "Levantine", "Modern Mediterranean"],
    priceRange: "$$",
    acceptsReservations: "True",
    hasMenu: "https://gibranandco.ae/menu",
    keywords:
      "Modern Lebanese Deli, Lebanese Restaurant Abu Dhabi, Lulu Island Dining, Warm Bread, Strong Coffee, Mezza, Charcoal Grills",
    areaServed: [
      { "@type": "Place", name: "Lulu Island, Abu Dhabi" },
      { "@type": "City", name: "Abu Dhabi" },
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Platinum Hospitality Management",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "All-Day Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "Open Kitchen", value: true },
      { "@type": "LocationFeatureSpecification", name: "Table Reservations via WhatsApp", value: true },
      { "@type": "LocationFeatureSpecification", name: "Freshly Baked Bread & Lebanese Coffee", value: true },
    ],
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
