import { Router } from "express";
import { db } from "@workspace/db";
import { sessionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateSessionBody,
  UpdateSessionBody,
  GetSessionParams,
  UpdateSessionParams,
  DeleteSessionParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(sessionsTable).orderBy(sessionsTable.createdAt);
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt?.toISOString() ?? null,
  })));
});

router.post("/", async (req, res) => {
  const body = CreateSessionBody.parse(req.body);
  const [row] = await db.insert(sessionsTable).values({
    type: body.type,
    status: body.status ?? "planned",
    testerId: body.testerId ?? null,
    deploymentId: body.deploymentId ?? null,
    environmentId: body.environmentId ?? null,
    duration: body.duration ?? null,
    notes: body.notes ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: null });
});

router.get("/:id", async (req, res) => {
  const { id } = GetSessionParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(sessionsTable).where(eq(sessionsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateSessionParams.parse({ id: Number(req.params.id) });
  const body = UpdateSessionBody.parse(req.body);
  const [row] = await db.update(sessionsTable).set({ ...body, updatedAt: new Date() }).where(eq(sessionsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), updatedAt: row.updatedAt?.toISOString() ?? null });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteSessionParams.parse({ id: Number(req.params.id) });
  await db.delete(sessionsTable).where(eq(sessionsTable.id, id));
  res.status(204).send();
});

export default router;
