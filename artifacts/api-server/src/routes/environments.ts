import { Router } from "express";
import { db } from "@workspace/db";
import { environmentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateEnvironmentBody,
  UpdateEnvironmentBody,
  GetEnvironmentParams,
  UpdateEnvironmentParams,
  DeleteEnvironmentParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(environmentsTable).orderBy(environmentsTable.createdAt);
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const body = CreateEnvironmentBody.parse(req.body);
  const [row] = await db.insert(environmentsTable).values({
    name: body.name,
    type: body.type,
    status: body.status ?? "active",
    location: body.location ?? null,
    description: body.description ?? null,
    accessNotes: body.accessNotes ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const { id } = GetEnvironmentParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(environmentsTable).where(eq(environmentsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateEnvironmentParams.parse({ id: Number(req.params.id) });
  const body = UpdateEnvironmentBody.parse(req.body);
  const [row] = await db.update(environmentsTable).set(body).where(eq(environmentsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteEnvironmentParams.parse({ id: Number(req.params.id) });
  await db.delete(environmentsTable).where(eq(environmentsTable.id, id));
  res.status(204).send();
});

export default router;
