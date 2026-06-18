import { Router } from "express";
import { db } from "@workspace/db";
import { incidentsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  CreateIncidentBody,
  UpdateIncidentBody,
  GetIncidentParams,
  UpdateIncidentParams,
  DeleteIncidentParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/severity-counts", async (_req, res) => {
  const rows = await db.select().from(incidentsTable);
  const counts = { low: 0, medium: 0, high: 0, critical: 0, safetyCritical: 0 };
  for (const r of rows) {
    if (r.severity === "low") counts.low++;
    else if (r.severity === "medium") counts.medium++;
    else if (r.severity === "high") counts.high++;
    else if (r.severity === "critical") counts.critical++;
    else if (r.severity === "safety_critical") counts.safetyCritical++;
  }
  res.json(counts);
});

router.get("/", async (_req, res) => {
  const rows = await db.select().from(incidentsTable).orderBy(desc(incidentsTable.createdAt));
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt?.toISOString() ?? null,
  })));
});

router.post("/", async (req, res) => {
  const body = CreateIncidentBody.parse(req.body);
  const [row] = await db.insert(incidentsTable).values({
    title: body.title,
    description: body.description ?? null,
    type: body.type,
    severity: body.severity,
    status: "open",
    deploymentId: body.deploymentId ?? null,
    deviceId: body.deviceId ?? null,
    testerId: body.testerId ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: null });
});

router.get("/:id", async (req, res) => {
  const { id } = GetIncidentParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(incidentsTable).where(eq(incidentsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateIncidentParams.parse({ id: Number(req.params.id) });
  const body = UpdateIncidentBody.parse(req.body);
  const [row] = await db.update(incidentsTable).set({ ...body, updatedAt: new Date() }).where(eq(incidentsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteIncidentParams.parse({ id: Number(req.params.id) });
  await db.delete(incidentsTable).where(eq(incidentsTable.id, id));
  res.status(204).send();
});

export default router;
