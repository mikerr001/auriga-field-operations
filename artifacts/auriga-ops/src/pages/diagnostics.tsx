import { useListDiagnostics } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Diagnostics() {
  const { data: diagnostics, isLoading } = useListDiagnostics();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Diagnostics</h1>
          <p className="text-muted-foreground mt-1">Hardware and runtime telemetry.</p>
        </div>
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
              {diagnostics?.map(diag => (
                <div key={diag.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-lg flex items-center gap-2">
                      Device #{diag.deviceId}
                      <Badge variant="secondary">{diag.type}</Badge>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    {diag.batteryLevel !== null && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Battery: </span>
                        <span className="font-mono">{diag.batteryLevel}%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {(!diagnostics || diagnostics.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No diagnostics records found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
