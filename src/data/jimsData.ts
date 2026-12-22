export type VerificationStatus = "verified" | "reported" | "historical" | "conflicting";
export type MenuCategory = "handhelds" | "curries" | "sides-drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  status: VerificationStatus;
}

export const address = "72 Albert Street, Dundee, DD4 6QH";
export const instagramUrl = "https://www.instagram.com/jims_delhi_club/";
export const mapsUrl = "https://maps.google.com/?q=72+Albert+Street,+Dundee,+DD4+6QH";

export const menuItems: MenuItem[] = [
  { id: "naanwich", name: "Butter chicken naanwich", category: "handhelds", description: "Sourdough naan, butter chicken, mozzarella, mango chutney and coriander.", status: "historical" },
  { id: "kati-roll", name: "Keema kati roll", category: "handhelds", description: "A spiced mince roll mentioned in earlier coverage.", status: "historical" },
  { id: "tikka-toast", name: "Chicken tikka toast", category: "handhelds", description: "A deli toastie with Indian-spiced chicken.", status: "historical" },
  { id: "munro", name: "The Munro Special", category: "curries", description: "A rotating special named in local food coverage.", status: "historical" },
  { id: "veggie-curry", name: "Vegetable curry", category: "curries", description: "A reported past board option. Ask about current dietary details.", status: "historical" },
  { id: "lassi", name: "Mango lassi", category: "sides-drinks", description: "A drink clue from past menu coverage.", status: "historical" },
];

export const hours = [
  { day: "Monday", time: "Closed", status: "reported" },
  { day: "Tuesday", time: "Closed", status: "reported" },
  { day: "Wednesday", time: "4pm to 8pm", status: "reported" },
  { day: "Thursday", time: "4pm to 8pm", status: "reported" },
  { day: "Friday", time: "12pm to 5pm or 6pm", status: "conflicting" },
  { day: "Saturday", time: "12pm to 4pm", status: "reported" },
  { day: "Sunday", time: "Closed", status: "reported" },
] as const;
