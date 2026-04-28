import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const applicationsTable = pgTable("applications", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  mobile: text("mobile").notNull(),
  country: text("country").notNull(),
  roleDescription: text("role_description").notNull(),
  wantHelpWith: text("want_help_with").array().notNull(),
  stressScore: integer("stress_score").notNull(),
  focusScore: integer("focus_score").notNull(),
  memoryScore: integer("memory_score").notNull(),
  mentalFatigueScore: integer("mental_fatigue_score").notNull(),
  sleepScore: integer("sleep_score").notNull(),
  pathwayInterest: text("pathway_interest").array().notNull(),
  pathwayFitReason: text("pathway_fit_reason").notNull(),
  continuationLikelihood: text("continuation_likelihood").notNull(),
  motivationType: text("motivation_type").notNull(),
  monthlySpend: text("monthly_spend").notNull(),
  takesPrescriptionMeds: boolean("takes_prescription_meds").notNull(),
  prescriptionMedsList: text("prescription_meds_list"),
  hasHealthConditions: boolean("has_health_conditions").notNull(),
  healthConditionsDetails: text("health_conditions_details"),
  isPregnantOrBreastfeeding: boolean("is_pregnant_or_breastfeeding").notNull(),
  canDoCheckIns: boolean("can_do_check_ins").notNull(),
  desiredChange: text("desired_change").notNull(),
  status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull().default("pending"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertApplicationSchema = createInsertSchema(applicationsTable).omit({ id: true, submittedAt: true });
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applicationsTable.$inferSelect;
