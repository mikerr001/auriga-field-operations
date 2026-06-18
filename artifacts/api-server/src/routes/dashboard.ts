import { Router } from "express";
import { db } from "@workspace/db";
import {
  deploymentsTable,
  incidentsTable,
  devicesTable,
  testersTable,
  feedbackTable,
  readinessTable,
  sessionsTable,
  diagnosticsTable,
} from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/summary", async (_req, res) => {
  const [deployments, incidents, devices, testers, feedback, readiness, sessions] = await Promise.all([
    db.select().from(deploymentsTable),
    db.select().from(incidentsTable),
    db.select().from(devicesTable),
    db.select().from(testersTable),
    db.select().from(feedbackTable),
    db.select().from(readinessTable),
    db.select().from(sessionsTable),
  ]);

  const activeDeployments = deployments.filter(d => d.status === "active").length;
  const openIncidents = incidents.filter(i => i.status === "open" || i.status === "investigating").length;
  const criticalIncidents = incidents.filter(i => i.severity === "critical" || i.severity === "safety_critical").length;
  const totalDevices = devices.length;
  const activeTesters = testers.filter(t => t.status === "active").length;
  const pendingFeedback = feedback.filter(f => f.status === "pending").length;
  const avgReadinessScore = readiness.length > 0
    ? readiness.reduce((sum, r) => sum + r.score, 0) / readiness.length
    : 0;
  const totalSessions = sessions.length;

  res.json({
    activeDeployments,
    openIncidents,
    criticalIncidents,
    totalDevices,
    activeTesters,
    pendingFeedback,
    avgReadinessScore: Math.round(avgReadinessScore * 10) / 10,
    totalSessions,
  });
});

router.get("/deployment-health", async (_req, res) => {
  const [deployments, incidents, diagnostics] = await Promise.all([
    db.select().from(deploymentsTable),
    db.select().from(incidentsTable),
    db.select().from(diagnosticsTable),
  ]);

  const health = deployments.map(d => {
    const dIncidents = incidents.filter(i => i.deploymentId === d.id);
    const dDiag = diagnostics.filter(diag => diag.deploymentId === d.id);
    const totalCrashes = dDiag.reduce((a, diag) => a + (diag.crashCount ?? 0), 0);
    const crashRate = dDiag.length > 0 ? totalCrashes / dDiag.length : 0;

    const batteryDrains = dDiag.filter(diag => diag.batteryDrain != null).map(diag => diag.batteryDrain!);
    const avgBatteryDrain = batteryDrains.length > 0
      ? batteryDrains.reduce((a, b) => a + b, 0) / batteryDrains.length
      : 0;

    const hazardIncidents = dIncidents.filter(i => i.type === "hazard" || i.type === "safety").length;
    const guidanceIncidents = dIncidents.filter(i => i.type === "guidance").length;
    const totalOps = Math.max(dDiag.length, 1);

    const stabilityScore = Math.max(0, 100 - crashRate * 10 - hazardIncidents * 5);
    const guidanceReliability = Math.max(0, 100 - (guidanceIncidents / totalOps) * 100);
    const hazardReliability = Math.max(0, 100 - (hazardIncidents / totalOps) * 100);

    return {
      deploymentId: d.id,
      name: d.name,
      stabilityScore: Math.round(stabilityScore * 10) / 10,
      crashRate: Math.round(crashRate * 100) / 100,
      batteryImpact: Math.round(avgBatteryDrain * 10) / 10,
      guidanceReliability: Math.round(guidanceReliability * 10) / 10,
      hazardReliability: Math.round(hazardReliability * 10) / 10,
      status: d.status,
    };
  });

  res.json(health);
});

router.get("/recent-incidents", async (_req, res) => {
  const rows = await db.select().from(incidentsTable).orderBy(desc(incidentsTable.createdAt)).limit(10);
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt?.toISOString() ?? null,
  })));
});

export default router;
