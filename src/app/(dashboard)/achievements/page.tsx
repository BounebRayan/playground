import { prisma } from "@/lib/db/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Achievements" };

export default async function AchievementsPage() {
  const achievements = await prisma.achievement.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">
          <span className="text-neon">Achievements</span>
        </h1>
        <p className="text-foreground-secondary mt-1">Unlock badges by competing</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((a) => (
          <Card key={a.slug}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl">🏅</span>
                <Badge variant="secondary">{a.category}</Badge>
              </div>
              <h3 className="font-display font-bold mb-1">{a.name}</h3>
              <p className="text-sm text-muted">{a.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
