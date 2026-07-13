import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  console.log("✅ Database connected successfully");
  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("❌ Database connection failed:");
  console.error(err);
  await prisma.$disconnect();
});