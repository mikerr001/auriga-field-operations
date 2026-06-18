import { useListIncidents } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Incidents() {
  const { data: incidents, isLoading } = useListIncidents();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Incidents</h1>
          <p className="text-muted-foreground mt-1">Track and resolve issues and safety hazards.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Report Incident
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
              {incidents?.map(incident => (
                <div key={incident.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      {incident.title}
                      <Badge 
                        variant="default"
                        className={`
                          ${incident.severity === 'safety_critical' ? 'bg-destructive text-white pulse-safety' : ''}
                          ${incident.severity === 'critical' ? 'bg-destructive text-white' : ''}
                          ${incident.severity === 'high' ? 'bg-warning text-warning-foreground' : ''}
                          ${incident.severity === 'medium' ? 'bg-yellow-500 text-black' : ''}
                          ${incident.severity === 'low' ? 'bg-blue-500 text-white' : ''}
                        `}
                      >
                        {incident.severity.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">{incident.status}</Badge>
                  </div>
                </div>
              ))}
              {(!incidents || incidents.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No incidents found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
