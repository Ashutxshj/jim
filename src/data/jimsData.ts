export type VerificationStatus = "verified" | "reported" | "historical" | "conflicting";
export type MenuCategory = "handhelds" | "curries" | "sides-drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceNote?: string;
  dietaryNote?: string;
  image: string;
  imageAlt: string;
  status: VerificationStatus;
}

export interface HoursRow {
  day: string;
  time: string;
  status: VerificationStatus;
  note?: string;
}

export const business = {
  name: "Jim's Delhi Club",
  shortName: "JDC",
  tagline: "Indian-inspired street food in Stobswell, Dundee",
  founder: "James \"Jim\" Ferrie",
  opened: "Late 2021",
  addressLine1: "72 Albert Street",
  addressLine2: "Stobswell, Dundee, DD4 6QH",
  country: "Scotland",
  fullAddress: "72 Albert Street, Dundee, DD4 6QH, Scotland",
  instagramHandle: "@jims_delhi_club",
  instagramUrl: "https://www.instagram.com/jims_delhi_club/",
  mapsUrl: "https://maps.google.com/?q=72+Albert+Street,+Dundee,+DD4+6QH",
  fsaStatus: "Pass",
  fsaDate: "14 May 2026",
  fsaAuthority: "Dundee City Council / Food Standards Agency (Scotland FHIS)",
  reportedPriceBand: "Reported £1 to £10 per item (verify on live board)",
};

export const heroMarqueeImages = [
  {
    src: "/images/hero-spread.jpg",
    alt: "Illustrative spread of Indian street-food naanwiches, kati rolls, chutneys, and mango lassi",
    label: "Street-Food Spread",
  },
  {
    src: "/images/naanwich.jpg",
    alt: "Illustrative blistered sourdough butter chicken naanwich with mango chutney and coriander",
    label: "Butter Chicken Naanwich",
  },
  {
    src: "/images/kati-roll.jpg",
    alt: "Illustrative spiced keema kati roll wrapped in kraft paper with red onion and chutney",
    label: "Keema Kati Roll",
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
    label: "Seasonal Vegetable Curry",
  },
  {
    src: "/images/mango-lassi.jpg",
    alt: "Illustrative golden mango lassi topped with crushed pistachio and saffron",
    label: "Mango Lassi",
  },
  {
    src: "/images/deli-interior.jpg",
    alt: "Illustrative small Scottish deli interior with green window frame, terracotta walls, and four stools",
    label: "Micro-Deli Vibe",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "naanwich",
    name: "Butter chicken naanwich",
    category: "handhelds",
    description:
      "Sourdough naan filled with butter chicken, mozzarella, mango chutney and fresh coriander. Mentioned repeatedly in Dundee press.",
    priceNote: "Verify live price",
    image: "/images/naanwich.jpg",
    imageAlt: "Illustrative butter chicken naanwich on stoneware plate",
    status: "historical",
  },
  {
    id: "kati-roll",
    name: "Keema kati roll",
    category: "handhelds",
    description:
      "Spiced minced meat wrapped in flaky flatbread, cited in past local coverage alongside other handheld deli specials.",
    priceNote: "Verify live price",
    image: "/images/kati-roll.jpg",
    imageAlt: "Illustrative spiced keema kati roll cut in half on kraft paper",
    status: "historical",
  },
  {
    id: "tikka-toast",
    name: "Chicken tikka toast",
    category: "handhelds",
    description:
      "Indian-spiced tikka meets a toasted deli sandwich format, noted among earlier rotating board favourites.",
    priceNote: "Verify live price",
    image: "/images/tikka-toast.jpg",
    imageAlt: "Toasted sourdough chicken tikka deli sandwich with melted cheddar and green chutney",
    status: "historical",
  },
  {
    id: "munro",
    name: "The Munro Special",
    category: "curries",
    description:
      "A signature fusion special reported in local food writing, reflecting Jim's Scottish-Indian playful naming.",
    priceNote: "Around £9.00 (past report)",
    image: "/images/munro-special.jpg",
    imageAlt: "Tandoori lamb chops and potato pakoras over saffron rice with masala gravy",
    status: "historical",
  },
  {
    id: "veggie-curry",
    name: "Vegetable curry",
    category: "curries",
    description:
      "Rotating seasonal vegetarian curry option. Exact ingredients and vegan/gluten-free options change with each board.",
    priceNote: "Around £6.50 (past report)",
    dietaryNote: "Vegetarian clue, confirm allergens at counter",
    image: "/images/veggie-curry.jpg",
    imageAlt: "Illustrative seasonal vegetable curry bowl with garlic naan and rice",
    status: "historical",
  },
  {
    id: "lassi",
    name: "Mango lassi",
    category: "sides-drinks",
    description:
      "Chilled mango yogurt drink cited alongside rotating juices and small snacks (reported £3 to £6 range for sides).",
    priceNote: "Verify live price",
    dietaryNote: "Contains dairy",
    image: "/images/mango-lassi.jpg",
    imageAlt: "Illustrative mango lassi topped with pistachio and saffron",
    status: "historical",
  },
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
    status: "Illustrative clues",
    detail: "Board rotates regularly. Past dishes and rough prices shown here are historical clues, not a live menu.",
  },
  {
    topic: "Phone / Email",
    status: "None listed",
    detail: "No public phone line, business email, or standalone website found. Instagram is the primary update channel.",
  },
];
