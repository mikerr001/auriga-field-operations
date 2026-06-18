import { useListSessions } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Sessions() {
  const { data: sessions, isLoading } = useListSessions();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sessions</h1>
          <p className="text-muted-foreground mt-1">Field tests and evaluations.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> New Session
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
              {sessions?.map(session => (
                <div key={session.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-lg">
                      Session #{session.id}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Type: {session.type.replace('_', ' ')}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <Badge variant="outline">{session.status}</Badge>
                  </div>
                </div>
              ))}
              {(!sessions || sessions.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No sessions found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
