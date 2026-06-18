import { Activity, ShieldAlert, CheckCircle, Database } from "lucide-react";
import {
  useGetDashboardSummary,
  useGetDeploymentHealth,
  useGetRecentIncidents
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useGetDashboardSummary();
  const { data: healthData, isLoading: healthLoading } = useGetDeploymentHealth();
  const { data: incidents, isLoading: incidentsLoading } = useGetRecentIncidents();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Auriga Command Center</h1>
          <p className="text-muted-foreground mt-1">Live overview of field operations.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deployments</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? <Skeleton className="h-8 w-[60px]" /> : (
              <div className="text-2xl font-bold">{summary?.activeDeployments ?? 0}</div>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Incidents</CardTitle>
            <ShieldAlert className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? <Skeleton className="h-8 w-[60px]" /> : (
              <div className="text-2xl font-bold text-destructive">{summary?.criticalIncidents ?? 0}</div>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Readiness</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? <Skeleton className="h-8 w-[60px]" /> : (
              <div className="text-2xl font-bold">{summary?.avgReadinessScore ?? 0}%</div>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
            <Database className="h-4 w-4 text-info" />
          </CardHeader>
          <CardContent>
            {summaryLoading ? <Skeleton className="h-8 w-[60px]" /> : (
              <div className="text-2xl font-bold">{summary?.totalDevices ?? 0}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-card">
          <CardHeader>
            <CardTitle>Deployment Health</CardTitle>
          </CardHeader>
          <CardContent>
            {healthLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                {healthData?.map(h => (
                  <div key={h.deploymentId} className="flex items-center justify-between">
                    <div className="font-mono text-sm">{h.name}</div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={h.stabilityScore > 80 ? "text-success" : "text-warning"}>
                        {h.stabilityScore}%
                      </Badge>
                    </div>
                  </div>
                ))}
                {(!healthData || healthData.length === 0) && (
                  <div className="text-sm text-muted-foreground">No health data available</div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="col-span-3 bg-card">
          <CardHeader>
            <CardTitle>Recent Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            {incidentsLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                {incidents?.map(incident => (
                  <div key={incident.id} className="flex flex-col gap-1 border-b border-border pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm truncate pr-2">{incident.title}</span>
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
                ))}
                {(!incidents || incidents.length === 0) && (
                  <div className="text-sm text-muted-foreground">No recent incidents</div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
