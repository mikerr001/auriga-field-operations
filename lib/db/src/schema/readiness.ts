import { pgTable, serial, text, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const readinessTable = pgTable("readiness", {
  id: serial("id").primaryKey(),
  deploymentId: integer("deployment_id").notNull(),
  level: text("level").notNull().default("prototype"),
  score: real("score").notNull().default(0),
  notes: text("notes"),
  criteria: text("criteria"),
  assessedBy: text("assessed_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at"),
});

export const insertReadinessSchema = createInsertSchema(readinessTable).omit({ id: true, createdAt: true });
export type InsertReadiness = z.infer<typeof insertReadinessSchema>;
export type Readiness = typeof readinessTable.$inferSelect;
