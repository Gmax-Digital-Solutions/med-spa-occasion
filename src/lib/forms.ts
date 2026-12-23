import { z } from "zod";
import { site } from "@/config/site";
import { occasions } from "@/content/occasions";
import { isName, isPhone, needs, stillNeed } from "@/lib/checks";
import { isDay, todayIn } from "@/lib/dates";
import { openDays } from "@/lib/visits";

/** Checked again on the server, so nobody can skip the rules on the page. */
export const replySchema = z.object({
  occasion: z.enum(occasions.map((o) => o.slug)),
  /** The day of the event. Empty when they aren't sure yet. */
  event: z.union([z.literal(""), z.string().refine(isDay)], "That date doesn’t look right."),
  day: z
    .string()
    .refine((v) => openDays(todayIn()).includes(v), "That day has just gone. Pick another."),
  time: z.enum(site.booking.times, stillNeed([needs.time])),
  name: z
    .string()
    .trim()
    .max(40, "That name is too long.")
    .refine(isName, stillNeed([needs.name])),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(isPhone, stillNeed([needs.phone])),
  side: z.boolean(),
});

export type ReplyInput = z.input<typeof replySchema>;
export type FormResult = { ok: true } | { ok: false; message: string };
