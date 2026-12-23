import Link from "next/link";
import { bookHref, site } from "@/config/site";

/** The last thing before the footer: one question, one line, one button. */
export function Closing({ title, text, dark }: { title: string; text: string; dark?: boolean }) {
  return (
    <section
      className={`flex flex-col items-center gap-6.5 px-gutter py-gap text-center ${dark ? "bg-lip text-white" : "bg-blush"}`}
    >
      <h2 className="max-w-[9em] invite text-ask">{title}</h2>
      <p className="text-lead">{text}</p>
      <Link href={bookHref()} className={dark ? "btn-lamp" : "btn-lip"}>
        {site.booking.label}
      </Link>
    </section>
  );
}
