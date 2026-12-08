
import { prisma } from "./prisma.js";

try {
  const notebooks = await prisma.notebook.findMany();

  console.log("Database connected successfully!");
  console.log("Notebooks:", notebooks);
} catch (error) {
  console.error("Database connection failed:", error);
} finally {
  await prisma.$disconnect();
}
