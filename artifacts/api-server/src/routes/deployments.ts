import { Router } from "express";
import { db } from "@workspace/db";
import { deploymentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateDeploymentBody,
  UpdateDeploymentBody,
  GetDeploymentParams,
  UpdateDeploymentParams,
  DeleteDeploymentParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const rows = await db.select().from(deploymentsTable).orderBy(deploymentsTable.createdAt);
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt?.toISOString() ?? null,
  })));
});

router.post("/", async (req, res) => {
  const body = CreateDeploymentBody.parse(req.body);
  const [row] = await db.insert(deploymentsTable).values({
    name: body.name,
    stage: body.stage ?? "pilot",
    status: body.status ?? "active",
    description: body.description ?? null,
    environmentId: body.environmentId ?? null,
    version: body.version ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: null });
});

router.get("/:id", async (req, res) => {
  const { id } = GetDeploymentParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(deploymentsTable).where(eq(deploymentsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateDeploymentParams.parse({ id: Number(req.params.id) });
  const body = UpdateDeploymentBody.parse(req.body);
  const [row] = await db.update(deploymentsTable).set({ ...body, updatedAt: new Date() }).where(eq(deploymentsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteDeploymentParams.parse({ id: Number(req.params.id) });
  await db.delete(deploymentsTable).where(eq(deploymentsTable.id, id));
  res.status(204).send();
});

export default router;
