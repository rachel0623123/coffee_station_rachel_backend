export interface SeedProduct {
  name: string;
  category: (typeof categories)[number];
  priceCents: number;
  rating: number;
  imageFile: string;
  description: string;
}

export const categories = ["Coffee", "Tea", "Breakfast", "Desserts", "Combos"] as const;

export const products: SeedProduct[] = [
  {
    name: "Latte",
    category: "Desserts",
    priceCents: 450,
    rating: 4.3,
    imageFile: "photo-1509042239860-f550ce710b93.avif",
    description: "Espresso with vanilla syrup, milk, and caramel drizzle.",
  },
  {
    name: "Americano",
    category: "Combos",
    priceCents: 950,
    rating: 4.6,
    imageFile: "photo-1610632380989-680fe40816c6.avif",
    description: "Espresso topped with hot water for a smooth, bold taste.",
  },
  {
    name: "Breakfast Plate",
    category: "Combos",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1533089860892-a7c6f0a88666.avif",
    description: "Fried egg on toast with grilled tomato and greens.",
  },
  {
    name: "Cappuccino",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1572442388796-11668a67e53d.avif",
    description: "Espresso with steamed milk and a thick layer of foam.",
  },
  {
    name: "Avocado Toast",
    category: "Breakfast",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1525351484163-7529414344d8.avif",
    description: "Toasted sourdough with smashed avocado and a pinch of salt.",
  },
  {
    name: "Green Tea",
    category: "Tea",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1582793988951-9aed5509eb97.avif",
    description: "Light, fresh green tea brewed to order.",
  },
  {
    name: "Flat White",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1541167760496-1628856ab772.avif",
    description: "Double espresso with silky steamed milk.",
  },
  {
    name: "Caramel Macchiato",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.9,
    imageFile: "photo-1517701550927-30cf4ba1dba5.avif",
    description: "Vanilla milk marked with espresso and caramel sauce.",
  },
  {
    name: "Butter Croissant",
    category: "Breakfast",
    priceCents: 1450,
    rating: 5.0,
    imageFile: "photo-1623334044303-241021148842.avif",
    description: "Flaky, golden croissant baked every morning.",
  },
  {
    name: "Mocha",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.9,
    imageFile: "photo-1534778101976-62847782c213.avif",
    description: "Espresso with chocolate sauce and steamed milk.",
  },
  {
    name: "Blueberry Cheesecake",
    category: "Desserts",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1533134242443-d4fd215305ad.avif",
    description: "Creamy cheesecake topped with blueberries.",
  },
  {
    name: "Chai Latte",
    category: "Tea",
    priceCents: 1450,
    rating: 4.9,
    imageFile: "photo-1570968915860-54d5c301fa9f (1).avif",
    description: "Spiced black tea with steamed milk.",
  },
  {
    name: "Earl Grey",
    category: "Tea",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1597318181409-cf64d0b5d8a2.avif",
    description: "Black tea with a light bergamot aroma.",
  },
];
