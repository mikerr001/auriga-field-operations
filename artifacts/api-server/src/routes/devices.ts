import { Router } from "express";
import { db } from "@workspace/db";
import { devicesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateDeviceBody,
  UpdateDeviceBody,
  GetDeviceParams,
  UpdateDeviceParams,
  DeleteDeviceParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db.select().from(devicesTable).orderBy(devicesTable.createdAt);
  res.json(rows.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    lastSeen: r.lastSeen?.toISOString() ?? null,
  })));
});

router.post("/", async (req, res) => {
  const body = CreateDeviceBody.parse(req.body);
  const [row] = await db.insert(devicesTable).values({
    identifier: body.identifier,
    model: body.model,
    firmwareVersion: body.firmwareVersion ?? null,
    status: body.status ?? "active",
    deploymentId: body.deploymentId ?? null,
    batteryHealth: body.batteryHealth ?? null,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString(), lastSeen: null });
});

router.get("/:id", async (req, res) => {
  const { id } = GetDeviceParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(devicesTable).where(eq(devicesTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), lastSeen: row.lastSeen?.toISOString() ?? null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateDeviceParams.parse({ id: Number(req.params.id) });
  const body = UpdateDeviceBody.parse(req.body);
  const [row] = await db.update(devicesTable).set(body).where(eq(devicesTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString(), lastSeen: row.lastSeen?.toISOString() ?? null });
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteDeviceParams.parse({ id: Number(req.params.id) });
  await db.delete(devicesTable).where(eq(devicesTable.id, id));
  res.status(204).send();
});

export default router;
