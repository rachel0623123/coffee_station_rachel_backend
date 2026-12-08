import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "../src/config/env";
import { PrismaClient } from "../src/generated/prisma/client";
import { categories, products } from "./seed-data";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });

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
