import { prisma } from "../src/lib/prisma";
import { categories, products } from "./seed-data";

const main = async () => {
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  for (const { category, ...product } of products) {
    const data = { ...product, category: { connect: { name: category } } };
    await prisma.product.upsert({
      where: { name: product.name },
      update: data,
      create: data,
    });
  }

  console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
};

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
