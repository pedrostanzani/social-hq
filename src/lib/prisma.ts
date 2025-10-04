import { PrismaClient } from "@/generated/prisma/client";
import { DefaultArgs } from "@/generated/prisma/runtime/library";

type PrismaClientWithOptions = PrismaClient<
  {
    omit: {
      friend: {
        isDeleted: true;
      };
    };
  },
  never,
  DefaultArgs
>;

const globalForPrisma = global as unknown as { prisma: PrismaClientWithOptions };

export const prisma =
  (globalForPrisma.prisma as PrismaClientWithOptions) ||
  new PrismaClient({
    omit: {
      friend: {
        isDeleted: true,
      },
    },
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
