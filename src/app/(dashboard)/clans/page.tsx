import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Clans" };

export default function ClansPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Clans
            <Badge>Coming in Sprint 6</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground-secondary text-sm">
            Clan system with chat, rankings, and weekly competitions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
