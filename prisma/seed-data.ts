export interface SeedProduct {
  name: string;
  category: string;
  priceCents: number;
  rating: number;
  imageFile: string;
  description: string;
}

export const categories = ["Coffee", "Tea", "Breakfast", "Desserts", "Combos"];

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
    imageFile: "photo-1517701550927-30cf4ba1dba5.avif",
    description: "Espresso topped with hot water for a smooth, bold taste.",
  },
  {
    name: "Cappuccino & Croissant",
    category: "Combos",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1525351484163-7529414344d8.avif",
    description: "A cappuccino with a warm butter croissant.",
  },
  {
    name: "Cappuccino",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1533089860892-a7c6f0a88666.avif",
    description: "Espresso with steamed milk and a thick layer of foam.",
  },
  {
    name: "Avocado Toast",
    category: "Breakfast",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1533134242443-d4fd215305ad.avif",
    description: "Toasted sourdough with smashed avocado and a pinch of salt.",
  },
  {
    name: "Green Tea",
    category: "Tea",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1534778101976-62847782c213.avif",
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
    imageFile: "photo-1554433607-66b5efe9d304.avif",
    description: "Vanilla milk marked with espresso and caramel sauce.",
  },
  {
    name: "Butter Croissant",
    category: "Breakfast",
    priceCents: 1450,
    rating: 5.0,
    imageFile: "photo-1556679343-c7306c1976bc.avif",
    description: "Flaky, golden croissant baked every morning.",
  },
  {
    name: "Mocha",
    category: "Coffee",
    priceCents: 1450,
    rating: 4.9,
    imageFile: "photo-1563805042-7684c019e1cb.avif",
    description: "Espresso with chocolate sauce and steamed milk.",
  },
  {
    name: "Chocolate Cake",
    category: "Desserts",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1567620905732-2d1ec7ab7445.avif",
    description: "Rich chocolate sponge with chocolate cream.",
  },
  {
    name: "Chai Latte",
    category: "Tea",
    priceCents: 1450,
    rating: 4.9,
    imageFile: "photo-1569864358642-9d1684040f43.avif",
    description: "Spiced black tea with steamed milk.",
  },
  {
    name: "Earl Grey",
    category: "Tea",
    priceCents: 1450,
    rating: 4.3,
    imageFile: "photo-1570968915860-54d5c301fa9f (1).avif",
    description: "Black tea with a light bergamot aroma.",
  },
];
