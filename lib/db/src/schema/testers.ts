import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const testersTable = pgTable("testers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  role: text("role").notNull().default("tester"),
  status: text("status").notNull().default("active"),
  sessionCount: integer("session_count").notNull().default(0),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTesterSchema = createInsertSchema(testersTable).omit({ id: true, createdAt: true });
export type InsertTester = z.infer<typeof insertTesterSchema>;
export type Tester = typeof testersTable.$inferSelect;
