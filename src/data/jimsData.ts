export type VerificationStatus = "verified" | "reported" | "historical" | "conflicting";
export type MenuCategory = "handhelds" | "curries" | "sweets-drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceNote: string;
  priceLinkLabel: string;
  dietaryNote?: string;
  image: string;
  imageAlt: string;
  tag: "Menu Board" | "Past Mention";
  status: VerificationStatus;
}

export interface DrinkItem {
  id: string;
  name: string;
  price: string;
  note?: string;
}

export interface HoursRow {
  day: string;
  time: string;
  status: VerificationStatus;
  note?: string;
}

export const menuBoardPostUrl = "https://www.instagram.com/p/Dgaiwo_lY96/?img_index=1";

export const business = {
  name: "Jim's Delhi Club",
  shortName: "JDC",
  tagline: "Indian-inspired street food in Stobswell, Dundee",
  founder: 'James "Jim" Ferrie',
  opened: "Late 2021",
  addressLine1: "72 Albert Street",
  addressLine2: "Stobswell, Dundee, DD4 6QH",
  country: "Scotland",
  fullAddress: "72 Albert Street, Dundee, DD4 6QH, Scotland",
  instagramHandle: "@jims_delhi_club",
  instagramUrl: "https://www.instagram.com/jims_delhi_club/",
  menuBoardPostUrl,
  mapsUrl: "https://maps.google.com/?q=72+Albert+Street,+Dundee,+DD4+6QH",
  fsaStatus: "Pass",
  fsaDate: "14 May 2026",
  fsaAuthority: "Dundee City Council / Food Standards Agency (Scotland FHIS)",
  reportedPriceBand: "£1.50 to £13.00 (from board post)",
};

export const heroMarqueeImages = [
  {
    src: "/images/festive-naanwich.jpg",
    alt: "Festive sourdough naanwich with spiced lamb mince curry, glazed root vegetables, smoked cheese, and lamb gravy",
    label: "Festive Naanwich · £13",
  },
  {
    src: "/images/naanwich.jpg",
    alt: "Blistered sourdough butter chicken naanwich with mango chutney, mozzarella, and coriander",
    label: "Butter Chicken Naanwich · £11",
  },
  {
    src: "/images/butter-lamb-kati-roll.jpg",
    alt: "Flaky paratha butter lamb kati roll with green chutney, mozzarella, and lamb jus for dipping",
    label: "Butter Lamb Kati Roll · £8.50",
  },
  {
    src: "/images/pakora-butty.jpg",
    alt: "Smashed vegetable pakora butty on toasted brioche bun with garlic yoghurt and onion chutney",
    label: "Smashed Pakora Butty (v) · £7.50",
  },
  {
    src: "/images/gulab-jamun.jpg",
    alt: "Warm gulab jamun topped with rose whipped cream, fresh raspberries, pistachios, and honey",
    label: "Gulab Jamun · £7",
  },
  {
    src: "/images/tikka-toast.jpg",
    alt: "Toasted sourdough chicken tikka sandwich with melted cheddar and green chutney",
    label: "Chicken Tikka Toast",
  },
  {
    src: "/images/munro-special.jpg",
    alt: "Tandoori lamb chops and potato pakoras over saffron pulao with masala gravy",
    label: "The Munro Special",
  },
  {
    src: "/images/veggie-curry.jpg",
    alt: "Seasonal vegetable curry served with blistered naan and basmati rice",
    label: "Vegetable Curry",
  },
  {
    src: "/images/mango-lassi.jpg",
    alt: "Golden mango lassi topped with crushed pistachio and saffron",
    label: "Mango Lassi · £2.50",
  },
  {
    src: "/images/deli-interior.jpg",
    alt: "Small Scottish deli interior with green window frame, terracotta walls, and four wooden stools",
    label: "Micro-Deli Counter",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "festive-naanwich",
    name: "Festive naanwich",
    category: "handhelds",
    description:
      "Lamb mince curry, tamarind n' honey glazed carrots, parsnips n' potatoes, smoked cheese, sourdough naan and lamb gravy.",
    priceNote: "£13.00",
    priceLinkLabel: "Verify live price",
    image: "/images/festive-naanwich.jpg",
    imageAlt: "Festive sourdough naanwich with spiced lamb mince, glazed root vegetables, smoked cheese, and lamb gravy",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "naanwich",
    name: "Butter chicken naanwich",
    category: "handhelds",
    description:
      "Sourdough naan, butter chicken, mango chutney, mozzarella, red chilli, red onion and coriander.",
    priceNote: "£11.00",
    priceLinkLabel: "Verify live price",
    image: "/images/naanwich.jpg",
    imageAlt: "Butter chicken naanwich on stoneware plate",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "butter-lamb-kati-roll",
    name: "Butter lamb kati roll",
    category: "handhelds",
    description:
      "Slow cooked butter lamb, green chutney, mozzarella, green chilli, spring onion and lamb jus for dipping.",
    priceNote: "£8.50",
    priceLinkLabel: "Verify live price",
    image: "/images/butter-lamb-kati-roll.jpg",
    imageAlt: "Flaky paratha butter lamb kati roll with green chutney, mozzarella, and dipping jus",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "pakora-butty",
    name: "Smashed pakora butty (v)",
    category: "handhelds",
    description:
      "Toasted brioche bun, veg pakora, garlic yoghurt, onion chutney, lemon and coriander.",
    priceNote: "£7.50",
    priceLinkLabel: "Verify live price",
    dietaryNote: "Vegetarian",
    image: "/images/pakora-butty.jpg",
    imageAlt: "Smashed vegetable pakora butty on toasted brioche bun with garlic yoghurt and onion chutney",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "gulab-jamun",
    name: "Gulab jamun",
    category: "sweets-drinks",
    description:
      "Warm Indian donuts with rose whipped cream, raspberries, pistachios and honey.",
    priceNote: "£7.00",
    priceLinkLabel: "Verify live price",
    dietaryNote: "Contains dairy & nuts",
    image: "/images/gulab-jamun.jpg",
    imageAlt: "Warm gulab jamun topped with rose whipped cream, raspberries, pistachios, and honey",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "lassi",
    name: "Mango lassi",
    category: "sweets-drinks",
    description:
      "Chilled golden mango yogurt drink served straight from the counter fridge alongside iced lattes and cans.",
    priceNote: "£2.50",
    priceLinkLabel: "Verify live price",
    dietaryNote: "Contains dairy",
    image: "/images/mango-lassi.jpg",
    imageAlt: "Mango lassi topped with pistachio and saffron",
    tag: "Menu Board",
    status: "reported",
  },
  {
    id: "kati-roll",
    name: "Keema kati roll",
    category: "handhelds",
    description:
      "A spiced mince roll mentioned in earlier Dundee press coverage alongside rotating flatbread wraps.",
    priceNote: "Verify live price",
    priceLinkLabel: "Verify live price",
    image: "/images/kati-roll.jpg",
    imageAlt: "Spiced keema kati roll cut in half on kraft paper",
    tag: "Past Mention",
    status: "historical",
  },
  {
    id: "tikka-toast",
    name: "Chicken tikka toast",
    category: "handhelds",
    description:
      "Indian-spiced tikka meets a toasted deli sandwich format, noted among earlier rotating board favourites.",
    priceNote: "Verify live price",
    priceLinkLabel: "Verify live price",
    image: "/images/tikka-toast.jpg",
    imageAlt: "Toasted sourdough chicken tikka deli sandwich with melted cheddar and green chutney",
    tag: "Past Mention",
    status: "historical",
  },
  {
    id: "munro",
    name: "The Munro Special",
    category: "curries",
    description:
      "A signature fusion special reported in local food writing, reflecting Jim's Scottish-Indian playful naming.",
    priceNote: "Around £9.00 (past report)",
    priceLinkLabel: "Verify live price",
    image: "/images/munro-special.jpg",
    imageAlt: "Tandoori lamb chops and potato pakoras over saffron rice with masala gravy",
    tag: "Past Mention",
    status: "historical",
  },
  {
    id: "veggie-curry",
    name: "Vegetable curry",
    category: "curries",
    description:
      "Rotating seasonal vegetarian curry option. Exact ingredients and vegan/gluten-free options change with each board.",
    priceNote: "Around £6.50 (past report)",
    priceLinkLabel: "Verify live price",
    dietaryNote: "Vegetarian clue, confirm allergens at counter",
    image: "/images/veggie-curry.jpg",
    imageAlt: "Seasonal vegetable curry bowl with garlic naan and rice",
    tag: "Past Mention",
    status: "historical",
  },
];

export const drinksBoard: DrinkItem[] = [
  { id: "drink-mango-lassi", name: "Mango lassi", price: "£2.50" },
  { id: "drink-iced-chai", name: "Iced chai latte", price: "£2.00" },
  { id: "drink-iced-rose", name: "Iced rose latte", price: "£2.00" },
  { id: "drink-cans", name: "Cans", price: "£1.50" },
];

export const hours: HoursRow[] = [
  { day: "Monday", time: "Closed", status: "reported" },
  { day: "Tuesday", time: "Closed", status: "reported" },
  { day: "Wednesday", time: "4:00 PM to 8:00 PM", status: "reported" },
  { day: "Thursday", time: "4:00 PM to 8:00 PM", status: "reported" },
  {
    day: "Friday",
    time: "12:00 PM to 5:00 PM / 6:00 PM",
    status: "conflicting",
    note: "Directory conflict",
  },
  { day: "Saturday", time: "12:00 PM to 4:00 PM", status: "reported" },
  { day: "Sunday", time: "Closed", status: "reported" },
];

export const pressMentions = [
  {
    source: "Food Standards Agency",
    detail: "FHIS Pass · Inspected 14 May 2026",
    note: "Verified official public record via Dundee City Council",
  },
  {
    source: "The Courier",
    detail: "Dundee local review & founder profile",
    note: "Covered lockdown origin, queues, green frontage, orange & blue interior, four counter seats",
  },
  {
    source: "The Skinny",
    detail: "Scottish culture & food coverage",
    note: "Highlighted rotating monthly Instagram-led menu on Albert Street",
  },
  {
    source: "Harden's",
    detail: "UK restaurant guide listing",
    note: "Noted compact takeaway-led Stobswell micro-deli format",
  },
];

export const verificationMatrix = [
  {
    topic: "Address & Handle",
    status: "Verified",
    detail: "72 Albert Street, Dundee, DD4 6QH (Stobswell) and @jims_delhi_club on Instagram.",
  },
  {
    topic: "Food Hygiene",
    status: "Verified",
    detail: "Scotland FHIS Pass rating inspected on 14 May 2026 (Dundee City Council).",
  },
  {
    topic: "Service Model",
    status: "Press-reported",
    detail: "Walk-in only, no bookings, roughly four counter seats, no Just Eat, Deliveroo or Uber Eats.",
  },
  {
    topic: "Opening Hours",
    status: "Needs live check",
    detail: "Staycation lists Friday closing at 6pm while Wanderlog lists around 5pm. Always confirm on Instagram.",
  },
  {
    topic: "Menu & Prices",
    status: "Board post + clues",
    detail: "Board items (Festive Naanwich, Butter Chicken Naanwich, Butter Lamb Kati Roll, Smashed Pakora Butty, Gulab Jamun, Mango Lassi, Iced Chai/Rose Lattes, Cans) reflect the linked Instagram menu post; older press clues are tagged Past Mention.",
  },
  {
    topic: "Phone / Email",
    status: "None listed",
    detail: "No public phone line, business email, or standalone website found. Instagram is the primary update channel.",
  },
];
