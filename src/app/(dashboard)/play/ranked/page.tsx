import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Ranked Battle" };

export default function RankedPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
      <Card className="border-neon/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Ranked Matchmaking
            <Badge>Coming in Sprint 4</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground-secondary text-sm">
            Redis-backed ELO matchmaking and realtime battles are scaffolded and
            will be wired up in the next sprint.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
