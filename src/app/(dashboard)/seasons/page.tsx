import { prisma } from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Seasons" };

export default async function SeasonsPage() {
  const seasons = await prisma.season.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Seasons</h1>
      </div>

      <div className="space-y-4">
        {seasons.map((season) => (
          <Card key={season.id} className={season.isActive ? "border-neon/30" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{season.name}</CardTitle>
                {season.isActive && <Badge>Active</Badge>}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                {new Date(season.startDate).toLocaleDateString()} —{" "}
                {new Date(season.endDate).toLocaleDateString()}
              </p>
              {season.description && (
                <p className="text-sm text-foreground-secondary mt-2">{season.description}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
