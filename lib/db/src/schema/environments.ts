import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const environmentsTable = pgTable("environments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull().default("office"),
  status: text("status").notNull().default("active"),
  location: text("location"),
  description: text("description"),
  accessNotes: text("access_notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertEnvironmentSchema = createInsertSchema(environmentsTable).omit({ id: true, createdAt: true });
export type InsertEnvironment = z.infer<typeof insertEnvironmentSchema>;
export type Environment = typeof environmentsTable.$inferSelect;
