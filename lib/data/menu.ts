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
    image: "",
    tag: "Chef's Pick",
    dmOrder: 1,
  },
  {
    id: "107",
    name: "Spicy Chicken Burger",
    description:
      "Spicy hand-breaded chicken breast tossed in Aleppo chili rub, smoked paprika aioli, and pickled peppers on artisan bun.",
    price: "AED 20.00",
    image: "",
    tag: "Spicy",
    dmOrder: 2,
  },
  {
    id: "109",
    name: "Double Beef Burger",
    description:
      "Double prime smashed beef patties with caramelized sweet shallots, melted aged cheddar, and house mustard glaze.",
    price: "AED 25.00",
    image: "",
    tag: "Signature",
    dmOrder: 3,
  },
  {
    id: "111",
    name: "Fried Chicken 2 PCS",
    description:
      "Two pieces of crunchy heritage spiced fried chicken, ultra crisp on the outside, juicy within, served with house dip.",
    price: "AED 15.00",
    image: "",
    tag: "Popular",
    dmOrder: 4,
  },
  {
    id: "112",
    name: "Chicken Tikka",
    description:
      "Boneless chicken morsels steeped in aromatic yogurt, coriander, and crushed spices, char-grilled to tender perfection.",
    price: "AED 15.00",
    image: "",
    tag: "House Favourite",
    dmOrder: 5,
  },
  {
    id: "117",
    name: "Chocolate Brownie",
    description:
      "Warm Belgian dark chocolate fudge brownie with molten center, topped with roasted Aleppo pistachios and vanilla cream.",
    price: "AED 15.00",
    image: "",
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
