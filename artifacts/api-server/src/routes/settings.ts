import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, salonSettingsTable } from "@workspace/db";
import { GetSettingsResponse, UpdateSettingsBody, UpdateSettingsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

/**
 * GET /settings — Return the singleton salon settings row.
 * Creates a default row (id=1) if none exists yet.
 */
router.get("/settings", async (req, res): Promise<void> => {
  let [settings] = await db
    .select()
    .from(salonSettingsTable)
    .where(eq(salonSettingsTable.id, 1));

  if (!settings) {
    [settings] = await db
      .insert(salonSettingsTable)
      .values({ id: 1 } as typeof salonSettingsTable.$inferInsert)
      .returning();
  }

  res.json(
    GetSettingsResponse.parse({
      id: settings.id,
      salonName: settings.salonName,
      adminName: settings.adminName,
      adminEmail: settings.adminEmail,
      adminPhone: settings.adminPhone,
      twilioAccountSid: settings.twilioAccountSid,
      // authToken is intentionally never returned
      whatsappFrom: settings.whatsappFrom,
      hasWhatsappConfigured:
        !!settings.twilioAccountSid &&
        !!settings.twilioAuthToken &&
        !!settings.whatsappFrom,
      isOnboarded: settings.isOnboarded,
      updatedAt: settings.updatedAt.toISOString(),
    }),
  );
});

/**
 * PUT /settings — Upsert the singleton settings row.
 * Never overwrites twilioAuthToken when the incoming value is empty/missing.
 */
router.put("/settings", async (req, res): Promise<void> => {
  const parsed = UpdateSettingsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const input = parsed.data;

  // Fetch existing row so we can preserve the auth token when not resupplied
  let [existing] = await db
    .select()
    .from(salonSettingsTable)
    .where(eq(salonSettingsTable.id, 1));

  const authToken =
    input.twilioAuthToken || existing?.twilioAuthToken || "";

  const values = {
    ...(input.salonName !== undefined && { salonName: input.salonName }),
    ...(input.adminName !== undefined && { adminName: input.adminName }),
    ...(input.adminEmail !== undefined && { adminEmail: input.adminEmail }),
    ...(input.adminPhone !== undefined && { adminPhone: input.adminPhone }),
    ...(input.twilioAccountSid !== undefined && {
      twilioAccountSid: input.twilioAccountSid,
    }),
    twilioAuthToken: authToken,
    ...(input.whatsappFrom !== undefined && {
      whatsappFrom: input.whatsappFrom,
    }),
    ...(input.isOnboarded !== undefined && { isOnboarded: input.isOnboarded }),
  };

  let updated: typeof salonSettingsTable.$inferSelect;
  if (existing) {
    [updated] = await db
      .update(salonSettingsTable)
      .set(values)
      .where(eq(salonSettingsTable.id, 1))
      .returning();
  } else {
    [updated] = await db
      .insert(salonSettingsTable)
      .values({ id: 1, ...values } as typeof salonSettingsTable.$inferInsert)
      .returning();
  }

  req.log.info("Salon settings updated");

  res.json(
    UpdateSettingsResponse.parse({
      id: updated.id,
      salonName: updated.salonName,
      adminName: updated.adminName,
      adminEmail: updated.adminEmail,
      adminPhone: updated.adminPhone,
      twilioAccountSid: updated.twilioAccountSid,
      whatsappFrom: updated.whatsappFrom,
      hasWhatsappConfigured:
        !!updated.twilioAccountSid &&
        !!updated.twilioAuthToken &&
        !!updated.whatsappFrom,
      isOnboarded: updated.isOnboarded,
      updatedAt: updated.updatedAt.toISOString(),
    }),
  );
});

export default router;
