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


export type Dish = {
  id: string;
  name: string;
  nameLocal?: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
  dmOrder?: number;
};

export const signatureDishes: Dish[] = [
  {
    id: "119",
    name: "Zinger Burger",
    description:
      "Crispy golden fried chicken fillet with fiery seasoning, layered with chilled iceberg lettuce and house toum mayo on a toasted brioche bun.",
    price: "AED 15.00",
    image: "https://erp-accurtae.s3.ap-south-1.amazonaws.com/arcanum-rms-media/items/1793964825919-df6b42b41cef-zinger.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIATIQGTY745M4RS4FP%2F20261123%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20261123T100255Z&X-Amz-Expires=3600&X-Amz-Signature=e0a023aae9832b9b97b5649c005c939aef0cd27c7236169c7fc81cc3eb83ec24&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject",
    tag: "Chef's Pick",
    dmOrder: 1,
  },
  {
    id: "107",
    name: "Spicy Chicken Burger",
    description:
      "Spicy hand-breaded chicken breast tossed in Aleppo chili rub, smoked paprika aioli, and pickled peppers on artisan bun.",
    price: "AED 20.00",
    image: "/images/dish-chicken.jpg",
    tag: "Spicy",
    dmOrder: 2,
  },
  {
    id: "109",
    name: "Double Beef Burger",
    description:
      "Double prime smashed beef patties with caramelized sweet shallots, melted aged cheddar, and house mustard glaze.",
    price: "AED 25.00",
    image: "/assets/gallery/charred-lamb-chops.jpg",
    tag: "Signature",
    dmOrder: 3,
  },
  {
    id: "111",
    name: "Fried Chicken 2 PCS",
    description:
      "Two pieces of crunchy heritage spiced fried chicken, ultra crisp on the outside, juicy within, served with house dip.",
    price: "AED 15.00",
    image: "/images/dish-chicken.jpg",
    tag: "Popular",
    dmOrder: 4,
  },
  {
    id: "112",
    name: "Chicken Tikka",
    description:
      "Boneless chicken morsels steeped in aromatic yogurt, coriander, and crushed spices, char-grilled to tender perfection.",
    price: "AED 15.00",
    image: "https://erp-accurtae.s3.ap-south-1.amazonaws.com/arcanum-rms-media/items/1793962747483-c60c3404ac23-gobi.jpg",
    tag: "House Favourite",
    dmOrder: 5,
  },
  {
    id: "117",
    name: "Chocolate Brownie",
    description:
      "Warm Belgian dark chocolate fudge brownie with molten center, topped with roasted Aleppo pistachios and vanilla cream.",
    price: "AED 15.00",
    image: "/images/dish-lava-cake.jpg",
    tag: "Dessert",
    dmOrder: 6,
  },
];

export type MenuCategory = {
  id: string;
  label: string;
  intro: string;
  order?: number;
  items: { name: string; note: string; price: string; id?: string; dmOrder?: number }[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "burgers",
    label: "Burgers",
    order: 1,
    intro: "Zinger, classic, double beef, and specialty chicken burgers crafted fresh to order.",
    items: [
      { id: "119", name: "Zinger Burger", note: "Crispy chicken fillet, iceberg lettuce, signature mayo", price: "AED 15.00", dmOrder: 1 },
      { id: "107", name: "Spicy Chicken Burger", note: "Hand-breaded spicy chicken, smoked paprika aioli", price: "AED 20.00", dmOrder: 2 },
      { id: "109", name: "Double Beef Burger", note: "Double smashed beef patties, cheddar, shallots", price: "AED 25.00", dmOrder: 3 },
      { id: "106", name: "Classic Chicken Burger", note: "Tender seasoned chicken fillet, garden greens", price: "AED 18.00", dmOrder: 4 },
    ],
  },
  {
    id: "fried-chicken",
    label: "Fried Chicken & Grills",
    order: 2,
    intro: "Heritage recipe crispy fried chicken and skewered chicken tikka.",
    items: [
      { id: "111", name: "Fried Chicken 2 PCS", note: "Two pieces crunchy spiced fried chicken with dip", price: "AED 15.00", dmOrder: 1 },
      { id: "112", name: "Chicken Tikka", note: "Boneless chicken steeped in spiced yogurt, char-grilled", price: "AED 15.00", dmOrder: 2 },
    ],
  },
  {
    id: "sides",
    label: "Sides & Fries",
    order: 3,
    intro: "Golden seasoned potato fries and savory sides to accompany your feast.",
    items: [
      { id: "113", name: "French Fries", note: "Triple-cooked golden potato batons with sea salt & dip", price: "AED 15.00", dmOrder: 1 },
    ],
  },
  {
    id: "beverages",
    label: "Beverages",
    order: 4,
    intro: "Cold drinks, refreshments, and artisan slow-extracted iced coffees.",
    items: [
      { id: "118", name: "Iced Coffee", note: "Slow-extracted cold brew with condensed cardamom cream", price: "AED 15.00", dmOrder: 1 },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    order: 5,
    intro: "Decadent dark chocolate brownies and indulgent sweet finishes.",
    items: [
      { id: "117", name: "Chocolate Brownie", note: "Warm Belgian dark chocolate fudge brownie with molten center", price: "AED 15.00", dmOrder: 1 },
    ],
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

/**
 * Scroll-linked narrative for the pinned "A Culinary Journey" sequence.
 * Each slide reveals in turn as the frame sequence scrubs forward.
 */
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
    {
      label: "Location",
      value: "Lulu Island, Abu Dhabi",
      icon: "pin",
    },
    {
      label: "Open Hours",
      value: "12:00 PM – 11:00 PM (Daily)",
      icon: "clock",
    },
    {
      label: "Call Us",
      value: "+971 56 876 3616",
      icon: "phone",
      id: "contact",
    },
  ];
