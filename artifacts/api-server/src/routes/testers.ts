import { Router } from "express";
import { db } from "@workspace/db";
import { testersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateTesterBody,
  UpdateTesterBody,
  GetTesterParams,
  UpdateTesterParams,
  DeleteTesterParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(testersTable).orderBy(testersTable.createdAt);
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const body = CreateTesterBody.parse(req.body);
  const [row] = await db.insert(testersTable).values({
    name: body.name,
    email: body.email ?? null,
    role: body.role,
    status: body.status ?? "active",
    notes: body.notes ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const { id } = GetTesterParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(testersTable).where(eq(testersTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateTesterParams.parse({ id: Number(req.params.id) });
  const body = UpdateTesterBody.parse(req.body);
  const [row] = await db.update(testersTable).set(body).where(eq(testersTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteTesterParams.parse({ id: Number(req.params.id) });
  await db.delete(testersTable).where(eq(testersTable.id, id));
  res.status(204).send();
});

export default router;
