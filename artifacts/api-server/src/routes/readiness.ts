import { Router } from "express";
import { db } from "@workspace/db";
import { readinessTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateReadinessBody,
  UpdateReadinessBody,
  GetReadinessParams,
  UpdateReadinessParams,
  DeleteReadinessParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(readinessTable).orderBy(readinessTable.createdAt);
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt?.toISOString() ?? null,
  })));
});

router.post("/", async (req, res) => {
  const body = CreateReadinessBody.parse(req.body);
  const [row] = await db.insert(readinessTable).values({
    deploymentId: body.deploymentId,
    level: body.level,
    score: body.score,
    notes: body.notes ?? null,
    criteria: body.criteria ?? null,
    assessedBy: body.assessedBy ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: null });
});

router.get("/:id", async (req, res) => {
  const { id } = GetReadinessParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(readinessTable).where(eq(readinessTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateReadinessParams.parse({ id: Number(req.params.id) });
  const body = UpdateReadinessBody.parse(req.body);
  const [row] = await db.update(readinessTable).set({ ...body, updatedAt: new Date() }).where(eq(readinessTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteReadinessParams.parse({ id: Number(req.params.id) });
  await db.delete(readinessTable).where(eq(readinessTable.id, id));
  res.status(204).send();
});

export default router;
