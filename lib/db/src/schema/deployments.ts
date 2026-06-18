import { pgTable, serial, text, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const deploymentsTable = pgTable("deployments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  stage: text("stage").notNull().default("pilot"),
  status: text("status").notNull().default("active"),
  description: text("description"),
  environmentId: integer("environment_id"),
  deviceCount: integer("device_count").notNull().default(0),
  testerCount: integer("tester_count").notNull().default(0),
  version: text("version"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at"),
});

export const insertDeploymentSchema = createInsertSchema(deploymentsTable).omit({ id: true, createdAt: true });
export type InsertDeployment = z.infer<typeof insertDeploymentSchema>;
export type Deployment = typeof deploymentsTable.$inferSelect;
