import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  PrismaClient,
  RankTier,
  AchievementCategory,
} from "../src/generated/prisma/client";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env and configure it.");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const ACHIEVEMENTS = [
  { slug: "first-victory", name: "First Blood", description: "Win your first battle", category: AchievementCategory.WINS, threshold: 1, sortOrder: 1 },
  { slug: "10-wins", name: "Contender", description: "Win 10 battles", category: AchievementCategory.WINS, threshold: 10, sortOrder: 2 },
  { slug: "100-wins", name: "Veteran", description: "Win 100 battles", category: AchievementCategory.WINS, threshold: 100, sortOrder: 3 },
  { slug: "1000-pushups", name: "Iron Arms", description: "Complete 1,000 pushups", category: AchievementCategory.REPS, threshold: 1000, exerciseType: "PUSHUP" as const, sortOrder: 4 },
  { slug: "10000-squats", name: "Thunder Thighs", description: "Complete 10,000 squats", category: AchievementCategory.REPS, threshold: 10000, exerciseType: "SQUAT" as const, sortOrder: 5 },
  { slug: "win-streak-5", name: "On Fire", description: "Win 5 battles in a row", category: AchievementCategory.STREAK, threshold: 5, sortOrder: 6 },
  { slug: "win-streak-10", name: "Unstoppable", description: "Win 10 battles in a row", category: AchievementCategory.STREAK, threshold: 10, sortOrder: 7 },
  { slug: "diamond-rank", name: "Diamond Hands", description: "Reach Diamond rank", category: AchievementCategory.RANK, rankTier: RankTier.DIAMOND, sortOrder: 8 },
  { slug: "grandmaster", name: "Legend", description: "Reach Grandmaster rank", category: AchievementCategory.RANK, rankTier: RankTier.GRANDMASTER, sortOrder: 9 },
];

async function main() {
  console.log("Seeding FitArena database...");

  const season = await prisma.season.upsert({
    where: { slug: "season-1" },
    update: {},
    create: {
      name: "Season 1: Genesis",
      slug: "season-1",
      description: "The inaugural season of FitArena. Prove yourself.",
      startDate: new Date("2026-01-01"),
      endDate: new Date("2026-06-30"),
      isActive: true,
      softResetFactor: 0.75,
    },
  });

  console.log(`Season: ${season.name}`);

  for (const achievement of ACHIEVEMENTS) {
    await prisma.achievement.upsert({
      where: { slug: achievement.slug },
      update: achievement,
      create: achievement,
    });
  }

  console.log(`Seeded ${ACHIEVEMENTS.length} achievements`);

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@fitarena.com";
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });

  if (!existingAdmin) {
    const bcrypt = await import("bcryptjs");
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD ?? "Admin123!", 12);

    await prisma.user.create({
      data: {
        email: adminEmail,
        emailVerified: new Date(),
        passwordHash,
        role: "ADMIN",
        profile: {
          create: {
            username: "fitarena_admin",
            displayName: "FitArena Admin",
            seasonId: season.id,
          },
        },
      },
    });
    console.log(`Admin user created: ${adminEmail}`);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
