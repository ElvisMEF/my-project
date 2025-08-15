import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  try {
    // Clear existing data
    await prisma.$transaction([
      prisma.review.deleteMany(),
      prisma.booking.deleteMany(),
      prisma.property.deleteMany(),
      prisma.host.deleteMany(),
      prisma.user.deleteMany(),
    ]);

    // Add seed data
    const host = await prisma.host.create({
      data: {
        username: "testhost",
        password: "password123",
        email: "host@example.com",
      },
    });

    const user = await prisma.user.create({
      data: {
        username: "testuser",
        password: "password123",
        email: "user@example.com",
      },
    });

    console.log("Database has been seeded");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
