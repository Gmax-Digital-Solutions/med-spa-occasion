import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { Reply, ReplyFromLink } from "@/components/forms/reply";

export const metadata: Metadata = {
  title: "Book a first visit",
  description:
    "Tell us the day you’re getting ready for and when you can come in. It takes a minute.",
};

export default function BookPage() {
  if (site.booking.url) redirect(site.booking.url);
  return (
    <Suspense fallback={<Reply isDemo={isDemo} />}>
      <ReplyFromLink isDemo={isDemo} />
    </Suspense>
  );
}
