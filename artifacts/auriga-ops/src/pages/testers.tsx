import { useListTesters } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Testers() {
  const { data: testers, isLoading } = useListTesters();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Testers</h1>
          <p className="text-muted-foreground mt-1">Manage field personnel.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Tester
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
              {testers?.map(tester => (
                <div key={tester.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-lg">
                      {tester.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {tester.email}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <Badge variant="secondary">{tester.role.replace('_', ' ')}</Badge>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Status: </span>
                      <span className="font-mono">{tester.status}</span>
                    </div>
                  </div>
                </div>
              ))}
              {(!testers || testers.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No testers found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
