import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, salonSettingsTable } from "@workspace/db";
import {
  SendWhatsappMessageBody,
  TestWhatsappConfigBody,
  SendWhatsappMessageResponse,
} from "@workspace/api-zod";
import { sendWhatsApp } from "../lib/twilio";

const router: IRouter = Router();

/**
 * Helper: Load the singleton settings row and check WhatsApp is configured.
 */
async function getWhatsappConfig() {
  const [settings] = await db
    .select()
    .from(salonSettingsTable)
    .where(eq(salonSettingsTable.id, 1));

  if (
    !settings ||
    !settings.twilioAccountSid ||
    !settings.twilioAuthToken ||
    !settings.whatsappFrom
  ) {
    return null;
  }
  return settings;
}

/**
 * POST /whatsapp/send — Send a WhatsApp message to any recipient.
 */
router.post("/whatsapp/send", async (req, res): Promise<void> => {
  const parsed = SendWhatsappMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const config = await getWhatsappConfig();
  if (!config) {
    res.status(400).json({
      error:
        "WhatsApp is not configured. Please complete the WhatsApp setup in Admin Settings.",
    });
    return;
  }

  const result = await sendWhatsApp({
    accountSid: config.twilioAccountSid,
    authToken: config.twilioAuthToken,
    from: config.whatsappFrom,
    to: parsed.data.to,
    body: parsed.data.message,
  });

  res.json(SendWhatsappMessageResponse.parse(result));
});

/**
 * POST /whatsapp/test — Send a test message to verify credentials.
 */
router.post("/whatsapp/test", async (req, res): Promise<void> => {
  const parsed = TestWhatsappConfigBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const config = await getWhatsappConfig();
  if (!config) {
    res.status(400).json({
      error:
        "WhatsApp is not configured. Please complete the WhatsApp setup in Admin Settings.",
    });
    return;
  }

  const result = await sendWhatsApp({
    accountSid: config.twilioAccountSid,
    authToken: config.twilioAuthToken,
    from: config.whatsappFrom,
    to: parsed.data.to,
    body: `✅ SalonOS WhatsApp test from ${config.salonName || "your salon"}. Your WhatsApp integration is working!`,
  });

  req.log.info({ to: parsed.data.to, success: result.success }, "WhatsApp test message sent");

  res.json(SendWhatsappMessageResponse.parse(result));
});

export default router;
