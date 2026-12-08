
import { PrismaMssql } from "@prisma/adapter-mssql";
import { PrismaClient } from "../../generated/prisma/client.ts";
import "dotenv/config";

// Read the database connection settings from our .env file
const adapter = new PrismaMssql({
  server: process.env.DB_SERVER,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
});

// Create a Prisma client connected through the SQL Server adapter
export const prisma = new PrismaClient({
  adapter,
});
