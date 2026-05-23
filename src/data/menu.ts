import spicyWings from "@/assets/spicy-wings.jpg";
import creamion from "@/assets/creamion-chicken.jpg";
import honey from "@/assets/honey-chicken.jpg";
import original from "@/assets/original-wings.jpg";
import garlic from "@/assets/garlic-wings.jpg";
import cup from "@/assets/chicken-cup.jpg";
import spicyBoneless from "@/assets/spicy-boneless.jpg";

export type Category = "Wings" | "Boneless" | "Sauces" | "Meals";
export type Tag = "spicy" | "creamy" | "honey" | "garlic" | "signature";

export interface MenuItem {
  id: string;
  name: string;
  arabic?: string;
  description: string;
  image: string;
  category: Category;
  tags: Tag[];
  price5: number;  // 5 pcs price (LE)
  price10: number; // 10 pcs price (LE)
  badge?: string;
}

export const menu: MenuItem[] = [
  {
    id: "spicy-wing-bong",
    name: "Spicy Fried Wing Bong",
    arabic: "أجنحة دجاج مقلية حارة",
    description: "Best quality wings tossed with 20+ seasonings, garlic and sugar — taste the KOKIO tradition.",
    image: spicyWings,
    category: "Wings",
    tags: ["spicy", "signature"],
    price5: 230,
    price10: 450,
    badge: "Bestseller",
  },
  {
    id: "creamion-chicken",
    name: "Creamion Chicken",
    arabic: "كريميون تشيكن",
    description: "Crispy chicken sprinkled with creamy mayo sauce and onions — sweet meets savory.",
    image: creamion,
    category: "Meals",
    tags: ["creamy", "signature"],
    price5: 330,
    price10: 650,
    badge: "Signature",
  },
  {
    id: "honey-chicken",
    name: "Honey Chicken",
    arabic: "هاني تشيكن",
    description: "Sweet honey sauce in harmony with crispy chicken wing bongs.",
    image: honey,
    category: "Wings",
    tags: ["honey"],
    price5: 350,
    price10: 600,
  },
  {
    id: "original",
    name: "Original Wing Bong",
    arabic: "أجنحة دجاج مقلي",
    description: "Only wing bongs — the best part of the chicken — fried to perfection.",
    image: original,
    category: "Wings",
    tags: ["signature"],
    price5: 200,
    price10: 390,
  },
  {
    id: "garlic-sauce",
    name: "Garlic Sauce Wings",
    arabic: "أجنحة دجاج بالثوم",
    description: "Crunchy savory garlic wings rolled in a nutritious sauce made from fresh garlic.",
    image: garlic,
    category: "Sauces",
    tags: ["garlic"],
    price5: 230,
    price10: 450,
  },
  {
    id: "chicken-cup",
    name: "Chicken Cup",
    arabic: "كوب فراخ محمرة",
    description: "Deep fried crispy chicken with mayonnaise & ketchup in a cup. Street-snack heaven.",
    image: cup,
    category: "Boneless",
    tags: ["creamy"],
    price5: 190,
    price10: 190,
  },
  {
    id: "spicy-boneless",
    name: "Spicy Fried Nuggets",
    arabic: "قطع الدجاج المقلي الحار",
    description: "Deep fried crispy nuggets glazed in sweet & spicy sauce — bite-sized boneless joy.",
    image: spicyBoneless,
    category: "Boneless",
    tags: ["spicy"],
    price5: 300,
    price10: 490,
  },
];

export const categories: Category[] = ["Wings", "Boneless", "Sauces", "Meals"];
export const tagOptions: Tag[] = ["spicy", "creamy", "honey", "garlic", "signature"];
