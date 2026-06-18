import { useListEnvironments } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Environments() {
  const { data: environments, isLoading } = useListEnvironments();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Environments</h1>
          <p className="text-muted-foreground mt-1">Testing locations and conditions.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Environment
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
              {environments?.map(env => (
                <div key={env.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-lg">
                      {env.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Type: {env.type.replace('_', ' ')}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <Badge variant="outline">{env.status}</Badge>
                  </div>
                </div>
              ))}
              {(!environments || environments.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No environments found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
