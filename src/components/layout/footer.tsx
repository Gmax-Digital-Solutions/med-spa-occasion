import Link from "next/link";
import { isDemo } from "@/config/env";
import { bookHref, phoneHref, site } from "@/config/site";
import { Address, DemoNote, Wordmark } from "@/components/demo/company";

export function Footer() {
  const links = [
    ...site.nav,
    { label: site.booking.label, href: bookHref() },
    { label: "Privacy", href: "/privacy" },
  ];
  return (
    <footer className="flex flex-col items-center gap-7 bg-night px-gutter pt-gap pb-24 text-center text-white">
      <p className="max-w-full pb-2 invite text-[clamp(72px,9vw,136px)] leading-none">
        <Wordmark />
      </p>
      <address className="text-[22px] leading-[1.45] not-italic">
        <Address withState />
        <br />
        {site.contact.hours}
        <br />
        <a href={phoneHref} className="underline-offset-6 hover:underline">
          {site.contact.phone}
        </a>
      </address>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="py-3 text-[20px] font-medium decoration-2 underline-offset-7 hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-3 max-w-[46em] text-fine text-blush">
        {isDemo ? (
          <DemoNote />
        ) : (
          <>
            © {new Date().getFullYear()} {site.name}
          </>
        )}
      </p>
    </footer>
  );
}
