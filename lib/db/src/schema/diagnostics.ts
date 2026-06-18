import { pgTable, serial, text, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const diagnosticsTable = pgTable("diagnostics", {
  id: serial("id").primaryKey(),
  type: text("type").notNull().default("runtime"),
  deviceId: integer("device_id").notNull(),
  deploymentId: integer("deployment_id"),
  cpuUsage: real("cpu_usage"),
  memoryUsage: real("memory_usage"),
  batteryLevel: real("battery_level"),
  batteryDrain: real("battery_drain"),
  crashCount: integer("crash_count"),
  latency: real("latency"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertDiagnosticSchema = createInsertSchema(diagnosticsTable).omit({ id: true, createdAt: true });
export type InsertDiagnostic = z.infer<typeof insertDiagnosticSchema>;
export type Diagnostic = typeof diagnosticsTable.$inferSelect;
