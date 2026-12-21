import type { IconName } from "@/components/icons";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reservation", href: "/reservation" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const pillars: { title: string; caption: string; icon: IconName }[] = [
  {
    title: "Authenticity",
    caption: "Lebanese recipes & cultural identity",
    icon: "book",
  },
  {
    title: "Quality",
    caption: "Care in ingredients & service",
    icon: "sun",
  },
  {
    title: "Generosity",
    caption: "Warmth of Lebanese homes",
    icon: "heart",
  },
  {
    title: "Simplicity",
    caption: "Thoughtful, understated settings",
    icon: "facade",
  },
];

export const corporateProfile = {
  management: "Platinum Hospitality Management",
  managingDirector: "Ahmad Atwi",
  vision:
    "To establish Gibran & Co. as a recognised Lebanese dining destination in the UAE known for its food, distinctive character and genuine hospitality.",
  mission:
    "To serve authentic Lebanese food in a comfortable and welcoming setting, maintaining high standards of quality, service and hospitality while staying true to our cultural roots.",
  values: [
    {
      title: "Authenticity",
      description: "Respecting Lebanese recipes, traditions and cultural identity.",
    },
    {
      title: "Quality",
      description: "Taking pride in the food we prepare, the ingredients we use and the service we provide.",
    },
    {
      title: "Generosity",
      description: "Welcoming every guest with the warmth and generosity found in Lebanese homes.",
    },
    {
      title: "Simplicity",
      description: "Believing that good food, thoughtful service and comfortable surroundings need little embellishment.",
    },
    {
      title: "Respect",
      description: "Treating our guests, colleagues and business partners with sincerity and consideration.",
    },
    {
      title: "Consistency",
      description: "Maintaining the same care and attention throughout every guest's visit.",
    },
  ],
  diningExperience: [
    {
      title: "Breakfast & Morning Coffee",
      description: "A relaxed start to the day with breakfast, warm bread and freshly prepared coffee.",
    },
    {
      title: "Lunch",
      description: "A comfortable setting for everyday meals, casual meetings and gatherings with family and friends.",
    },
    {
      title: "Evening Dining",
      description: "A place to enjoy Lebanese food, share dishes and spend time in good company.",
    },
    {
      title: "Hospitality",
      description:
        "Friendly, attentive and personal service that reflects the traditions of Lebanese hospitality. Whether guests are stopping by for a coffee or staying for a full meal, the intention is to make them feel welcome.",
    },
  ],
};

export type RestaurantLocation = {
  id: string;
  city: string;
  district: string;
  country: string;
  address: string;
  hours: string;
  phone: string;
  badge?: string;
  mapUrl: string;
};

export const restaurantLocations: RestaurantLocation[] = [
  {
    id: "abu-dhabi",
    city: "Abu Dhabi",
    district: "Lulu Island",
    country: "United Arab Emirates",
    address: "Lulu Island, Abu Dhabi, United Arab Emirates",
    hours: "12:00 PM – 11:00 PM (Daily)",
    phone: "+971 56 876 3616",
    badge: "Flagship House",
    mapUrl: "https://maps.google.com/?q=Lulu+Island+Abu+Dhabi",
  },
];

export const marqueeItems = [
  "Warm Bread",
  "Strong Coffee",
  "For The Other Half Of Your Hunger",
  "Modern Lebanese Deli",
  "Plates Passed & Stories Unfolded",
  "You Are The & Co.",
];

export const journeySlides = [
  {
    eyebrow: "Modern Lebanese Deli • All-Day Dining",
    line1: "A Culinary Journey",
    line2: "Rooted in Lebanon",
    body: "The menu brings together familiar Lebanese favourites, contemporary deli-style dishes, freshly prepared meals and food made for sharing.",
    label: "Our Cuisine",
  },
  {
    eyebrow: "Open Kitchen • Casual Yet Refined",
    line1: "Warm Bread,",
    line2: "Strong Coffee",
    body: "An open kitchen allows guests to see the preparation behind their meals — equally suited to a quick morning coffee, a casual lunch or an evening around the table.",
    label: "Our Concept",
  },
  {
    eyebrow: "Warm Ivory • Pale Timber • Soft Sage",
    line1: "Heritage",
    line2: "Reinterpreted",
    body: "Traditional geometric floor tiles, engraved dining tables, caned chairs and handcrafted ceramics retain the warmth and character of a Lebanese home in a modern setting.",
    label: "Interior & Ambiance",
  },
  {
    eyebrow: "Lulu Island • Abu Dhabi, UAE",
    line1: "Every Plate",
    line2: "Made for Sharing",
    body: "From a simple breakfast to a generous meal shared among friends, our food reflects the way Lebanese people enjoy eating together.",
    label: "Dining Experience",
  },
];

export const infoStrip: {
  label: string;
  value: string;
  icon: IconName;
  id?: string;
}[] = [
  { label: "Location", value: "Lulu Island, Abu Dhabi", icon: "pin" },
  { label: "Open Hours", value: "12:00 PM – 11:00 PM (Daily)", icon: "clock" },
  { label: "Call Us", value: "+971 56 876 3616", icon: "phone", id: "contact" },
];
