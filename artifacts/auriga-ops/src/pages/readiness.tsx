import { useListReadiness } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Readiness() {
  const { data: readiness, isLoading } = useListReadiness();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Readiness</h1>
          <p className="text-muted-foreground mt-1">Assessments and scoring.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> New Assessment
        </Button>
      </div>

      <Card className="bg-card">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : (
            <div className="divide-y divide-border">
              {readiness?.map(r => (
                <div key={r.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-lg flex items-center gap-2">
                      Deployment #{r.deploymentId}
                      <Badge variant="outline">{r.level.replace('_', ' ')}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Assessed by {r.assessedBy || 'System'}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div className="text-2xl font-bold font-mono text-primary">
                      {r.score}%
                    </div>
                  </div>
                </div>
              ))}
              {(!readiness || readiness.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No readiness assessments found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
