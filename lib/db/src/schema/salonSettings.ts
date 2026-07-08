import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const salonSettingsTable = pgTable("salon_settings", {
  id: serial("id").primaryKey(),
  // Admin profile
  salonName: text("salon_name").notNull().default(""),
  adminName: text("admin_name").notNull().default(""),
  adminEmail: text("admin_email").notNull().default(""),
  adminPhone: text("admin_phone").notNull().default(""),
  // Twilio / WhatsApp credentials
  twilioAccountSid: text("twilio_account_sid").notNull().default(""),
  twilioAuthToken: text("twilio_auth_token").notNull().default(""),
  whatsappFrom: text("whatsapp_from").notNull().default(""),
  // Onboarding state
  isOnboarded: boolean("is_onboarded").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSalonSettingsSchema = createInsertSchema(salonSettingsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertSalonSettings = z.infer<typeof insertSalonSettingsSchema>;
export type SalonSettings = typeof salonSettingsTable.$inferSelect;
