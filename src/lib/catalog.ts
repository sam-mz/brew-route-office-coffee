import {
  CakeSlice,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  GlassWater,
  IceCreamCone,
  Leaf,
  PartyPopper,
  Popcorn,
  Sandwich,
  Users,
  type LucideIcon,
} from "lucide-react";

export const CATEGORIES = [
  "Hot Coffee",
  "Cold Coffee",
  "Tea & Drinks",
  "Sandwiches",
  "Pastries",
  "Savoury Snacks",
  "Desserts",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: Category;
  rating: number;
  popular: boolean;
  icon: LucideIcon;
};

export type OfficePackage = {
  id: string;
  name: string;
  serves: number;
  desc: string;
  includes: string[];
  price: number;
  icon: LucideIcon;
};

// Example menu. Replace with the real menu and prices.
export const PRODUCTS: Product[] = [
  { id: "cappuccino", name: "Cappuccino", desc: "Double shot, velvety foam", price: 149, category: "Hot Coffee", rating: 4.8, popular: true, icon: Coffee },
  { id: "latte", name: "Caffè Latte", desc: "Smooth espresso with steamed milk", price: 159, category: "Hot Coffee", rating: 4.7, popular: true, icon: Coffee },
  { id: "americano", name: "Americano", desc: "Bold espresso, hot water", price: 129, category: "Hot Coffee", rating: 4.5, popular: false, icon: Coffee },
  { id: "filter-coffee", name: "Filter Coffee", desc: "South Indian style, frothy", price: 99, category: "Hot Coffee", rating: 4.9, popular: true, icon: Coffee },
  { id: "iced-latte", name: "Iced Latte", desc: "Chilled espresso and milk over ice", price: 179, category: "Cold Coffee", rating: 4.6, popular: true, icon: CupSoda },
  { id: "cold-brew", name: "Cold Brew", desc: "Steeped for 18 hours", price: 189, category: "Cold Coffee", rating: 4.7, popular: false, icon: CupSoda },
  { id: "frappe-mocha", name: "Mocha Frappé", desc: "Blended coffee, chocolate, cream", price: 219, category: "Cold Coffee", rating: 4.6, popular: false, icon: IceCreamCone },
  { id: "masala-chai", name: "Masala Chai", desc: "Spiced milk tea", price: 79, category: "Tea & Drinks", rating: 4.8, popular: true, icon: Leaf },
  { id: "green-tea", name: "Green Tea", desc: "Light and refreshing", price: 89, category: "Tea & Drinks", rating: 4.3, popular: false, icon: Leaf },
  { id: "lime-soda", name: "Fresh Lime Soda", desc: "Sweet, salted or mixed", price: 99, category: "Tea & Drinks", rating: 4.4, popular: false, icon: GlassWater },
  { id: "veg-sandwich", name: "Grilled Veg Sandwich", desc: "Cheese, peppers, mint chutney", price: 169, category: "Sandwiches", rating: 4.5, popular: false, icon: Sandwich },
  { id: "chicken-club", name: "Chicken Club Sandwich", desc: "Triple layer, toasted", price: 229, category: "Sandwiches", rating: 4.7, popular: true, icon: Sandwich },
  { id: "paneer-wrap", name: "Paneer Tikka Wrap", desc: "Smoky paneer, crunchy salad", price: 199, category: "Sandwiches", rating: 4.6, popular: false, icon: Sandwich },
  { id: "croissant", name: "Butter Croissant", desc: "Baked fresh every morning", price: 119, category: "Pastries", rating: 4.8, popular: true, icon: Croissant },
  { id: "muffin", name: "Blueberry Muffin", desc: "Soft, with a crumble top", price: 129, category: "Pastries", rating: 4.5, popular: false, icon: Croissant },
  { id: "samosa", name: "Samosa (2 pc)", desc: "Crisp, with tamarind chutney", price: 69, category: "Savoury Snacks", rating: 4.7, popular: true, icon: Popcorn },
  { id: "masala-fries", name: "Masala Fries", desc: "Tossed in house spice mix", price: 129, category: "Savoury Snacks", rating: 4.4, popular: false, icon: Popcorn },
  { id: "brownie", name: "Chocolate Brownie", desc: "Fudgy, with walnuts", price: 139, category: "Desserts", rating: 4.8, popular: true, icon: Cookie },
  { id: "cheesecake", name: "Cheesecake Slice", desc: "Baked, with berry compote", price: 189, category: "Desserts", rating: 4.6, popular: false, icon: CakeSlice },
];

// Example packages. Replace with the real packages and prices.
export const PACKAGES: OfficePackage[] = [
  {
    id: "pkg-morning",
    name: "Morning Meeting Box",
    serves: 6,
    desc: "Coffee and pastries for a small team huddle.",
    includes: ["6 hot coffees of your choice", "6 butter croissants", "Cups, stirrers and sugar"],
    price: 899,
    icon: Coffee,
  },
  {
    id: "pkg-break",
    name: "Team Coffee Break",
    serves: 10,
    desc: "An afternoon pick-me-up for the whole team.",
    includes: ["10 hot or cold coffees", "10 samosas", "5 chocolate brownies"],
    price: 1499,
    icon: Users,
  },
  {
    id: "pkg-celebration",
    name: "Celebration Package",
    serves: 15,
    desc: "Birthdays, farewells and small wins.",
    includes: ["15 drinks of your choice", "Sandwich platter", "Dessert box with brownies and muffins"],
    price: 2499,
    icon: PartyPopper,
  },
  {
    id: "pkg-allhands",
    name: "All-Hands Party",
    serves: 30,
    desc: "Everything for a full office get-together.",
    includes: ["30 drinks of your choice", "Sandwich and wrap platters", "Savoury snack trays", "Dessert box"],
    price: 4499,
    icon: PartyPopper,
  },
];

export type CatalogItem = { id: string; name: string; price: number };

export function findItem(id: string): CatalogItem | undefined {
  return PRODUCTS.find((p) => p.id === id) ?? PACKAGES.find((p) => p.id === id);
}
