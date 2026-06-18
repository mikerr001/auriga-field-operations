import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const feedbackTable = pgTable("feedback", {
  id: serial("id").primaryKey(),
  source: text("source").notNull().default("tester"),
  category: text("category").notNull().default("general"),
  content: text("content").notNull(),
  rating: integer("rating"),
  status: text("status").notNull().default("pending"),
  testerId: integer("tester_id"),
  deploymentId: integer("deployment_id"),
  sessionId: integer("session_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertFeedbackSchema = createInsertSchema(feedbackTable).omit({ id: true, createdAt: true });
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type Feedback = typeof feedbackTable.$inferSelect;
