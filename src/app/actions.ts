"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { findOccasion } from "@/content/occasions";
import { sayFull } from "@/lib/dates";
import { replySchema, type FormResult, type ReplyInput } from "@/lib/forms";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

/** `website` is a field people never see. Only bots fill it in. */
export async function sendReply(input: ReplyInput & { website?: string }): Promise<FormResult> {
  if (input?.website) return { ok: true };
  const parsed = replySchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  const r = parsed.data;
  const when = `${sayFull(r.day)} at ${r.time}`;
  const occasion = findOccasion(r.occasion);
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject: `First visit: ${r.name}, ${when}`,
      text: [
        `Name: ${r.name}`,
        `Number: ${r.phone}`,
        `Wants to come in: ${when}`,
        `Getting ready for: ${occasion?.form}`,
        occasion?.dated &&
          `On: ${r.event ? `${sayFull(r.event)} ${r.event.slice(0, 4)}` : "not sure yet"}`,
        `Side door: ${r.side ? "yes, please" : "no"}`,
        "",
        "Nothing has been confirmed. Please text them back.",
      ]
        .filter((line) => typeof line === "string")
        .join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
