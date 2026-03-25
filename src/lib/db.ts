import { PrismaClient } from "@prisma/client";
import { enhance } from "@zenstackhq/runtime";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export function getEnhancedPrisma(userId?: string) {
  return enhance(prisma, { user: userId ? { id: userId } : undefined });
}

export default prisma;
