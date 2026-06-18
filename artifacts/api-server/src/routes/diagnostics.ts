import { Router } from "express";
import { db } from "@workspace/db";
import { diagnosticsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateDiagnosticBody,
  GetDiagnosticParams,
  DeleteDiagnosticParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(diagnosticsTable).orderBy(diagnosticsTable.createdAt);
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const body = CreateDiagnosticBody.parse(req.body);
  const [row] = await db.insert(diagnosticsTable).values({
    type: body.type,
    deviceId: body.deviceId,
    deploymentId: body.deploymentId ?? null,
    cpuUsage: body.cpuUsage ?? null,
    memoryUsage: body.memoryUsage ?? null,
    batteryLevel: body.batteryLevel ?? null,
    batteryDrain: body.batteryDrain ?? null,
    crashCount: body.crashCount ?? null,
    latency: body.latency ?? null,
    notes: body.notes ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const { id } = GetDiagnosticParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(diagnosticsTable).where(eq(diagnosticsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteDiagnosticParams.parse({ id: Number(req.params.id) });
  await db.delete(diagnosticsTable).where(eq(diagnosticsTable.id, id));
  res.status(204).send();
});

export default router;
