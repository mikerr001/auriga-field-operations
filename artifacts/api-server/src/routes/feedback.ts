import { Router } from "express";
import { db } from "@workspace/db";
import { feedbackTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateFeedbackBody,
  UpdateFeedbackBody,
  GetFeedbackParams,
  UpdateFeedbackParams,
  DeleteFeedbackParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(feedbackTable).orderBy(feedbackTable.createdAt);
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const body = CreateFeedbackBody.parse(req.body);
  const [row] = await db.insert(feedbackTable).values({
    source: body.source,
    category: body.category,
    content: body.content,
    rating: body.rating ?? null,
    status: "pending",
    testerId: body.testerId ?? null,
    deploymentId: body.deploymentId ?? null,
    sessionId: body.sessionId ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const { id } = GetFeedbackParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(feedbackTable).where(eq(feedbackTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateFeedbackParams.parse({ id: Number(req.params.id) });
  const body = UpdateFeedbackBody.parse(req.body);
  const [row] = await db.update(feedbackTable).set(body).where(eq(feedbackTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteFeedbackParams.parse({ id: Number(req.params.id) });
  await db.delete(feedbackTable).where(eq(feedbackTable.id, id));
  res.status(204).send();
});

export default router;
