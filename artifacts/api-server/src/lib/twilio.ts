import twilio from "twilio";
import { logger } from "./logger";

export interface SendWhatsAppOptions {
  accountSid: string;
  authToken: string;
  from: string; // E.164 e.g. "+14155238886"
  to: string;   // E.164 e.g. "+919876543210"
  body: string;
}

export interface SendWhatsAppResult {
  success: boolean;
  messageSid: string | null;
  error: string | null;
}

export async function sendWhatsApp(opts: SendWhatsAppOptions): Promise<SendWhatsAppResult> {
  const { accountSid, authToken, from, to, body } = opts;

  if (!accountSid || !authToken || !from) {
    return { success: false, messageSid: null, error: "WhatsApp not configured. Please complete setup in Settings." };
  }

  try {
    const client = twilio(accountSid, authToken);
    const message = await client.messages.create({
      from: `whatsapp:${from}`,
      to: `whatsapp:${to}`,
      body,
    });
    logger.info({ messageSid: message.sid, to }, "WhatsApp message sent");
    return { success: true, messageSid: message.sid, error: null };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error sending WhatsApp message";
    logger.error({ err, to }, "WhatsApp send failed");
    return { success: false, messageSid: null, error: msg };
  }
}
