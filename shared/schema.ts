import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, date, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User accounts - minimal for this app
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Fixed monthly debts (highest priority)
export const fixedDebts = pgTable("fixed_debts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: integer("due_date").notNull(), // day of month (1-31)
  isPaid: boolean("is_paid").default(false),
  paidAt: date("paid_at"),
});

// Serasa debts (lower priority than fixed)
export const serasaDebts = pgTable("serasa_debts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: date("due_date").notNull(),
  isPaid: boolean("is_paid").default(false),
  paidAt: date("paid_at"),
});

// Personal goals and leisure targets
export const personalGoals = pgTable("personal_goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  targetAmount: decimal("target_amount", { precision: 10, scale: 2 }).notNull(),
  accumulatedAmount: decimal("accumulated_amount", { precision: 10, scale: 2 }).default("0"),
  deadline: date("deadline"),
  isCompleted: boolean("is_completed").default(false),
  goalType: text("goal_type").notNull(), // 'personal' or 'leisure'
});

// Vehicle and work configuration
export const workConfig = pgTable("work_config", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fuelPricePerLiter: decimal("fuel_price_per_liter", { precision: 6, scale: 3 }).notNull(),
  carEfficiencyKmPerLiter: decimal("car_efficiency_km_per_liter", { precision: 6, scale: 2 }).notNull(),
  earningsPerKmMin: decimal("earnings_per_km_min", { precision: 6, scale: 3 }).notNull(),
  earningsPerKmMax: decimal("earnings_per_km_max", { precision: 6, scale: 3 }).notNull(),
  earningsPerKmAvg: decimal("earnings_per_km_avg", { precision: 6, scale: 3 }).notNull(),
  earningsPerHourMin: decimal("earnings_per_hour_min", { precision: 6, scale: 2 }).notNull(),
  earningsPerHourMax: decimal("earnings_per_hour_max", { precision: 6, scale: 2 }).notNull(),
  earningsPerHourAvg: decimal("earnings_per_hour_avg", { precision: 6, scale: 2 }).notNull(),
});

// Daily earnings and expenses tracking
export const dailyRecords = pgTable("daily_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  targetAmount: decimal("target_amount", { precision: 10, scale: 2 }).notNull(),
  actualEarnings: decimal("actual_earnings", { precision: 10, scale: 2 }).default("0"),
  fuelExpenses: decimal("fuel_expenses", { precision: 10, scale: 2 }).default("0"),
  otherExpenses: decimal("other_expenses", { precision: 10, scale: 2 }).default("0"),
  kmDriven: decimal("km_driven", { precision: 8, scale: 1 }).default("0"),
  hoursWorked: decimal("hours_worked", { precision: 4, scale: 1 }).default("0"),
  goalMet: boolean("goal_met").default(false),
});

// Create insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFixedDebtSchema = createInsertSchema(fixedDebts).omit({
  id: true,
  isPaid: true,
  paidAt: true,
});

export const insertSerasaDebtSchema = createInsertSchema(serasaDebts).omit({
  id: true,
  isPaid: true,
  paidAt: true,
});

export const insertPersonalGoalSchema = createInsertSchema(personalGoals).omit({
  id: true,
  accumulatedAmount: true,
  isCompleted: true,
});

export const insertWorkConfigSchema = createInsertSchema(workConfig).omit({
  id: true,
});

export const insertDailyRecordSchema = createInsertSchema(dailyRecords).omit({
  id: true,
});

// Export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertFixedDebt = z.infer<typeof insertFixedDebtSchema>;
export type FixedDebt = typeof fixedDebts.$inferSelect;

export type InsertSerasaDebt = z.infer<typeof insertSerasaDebtSchema>;
export type SerasaDebt = typeof serasaDebts.$inferSelect;

export type InsertPersonalGoal = z.infer<typeof insertPersonalGoalSchema>;
export type PersonalGoal = typeof personalGoals.$inferSelect;

export type InsertWorkConfig = z.infer<typeof insertWorkConfigSchema>;
export type WorkConfig = typeof workConfig.$inferSelect;

export type InsertDailyRecord = z.infer<typeof insertDailyRecordSchema>;
export type DailyRecord = typeof dailyRecords.$inferSelect;
