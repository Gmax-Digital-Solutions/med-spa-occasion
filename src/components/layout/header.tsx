"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookHref, phoneHref, site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { Menu } from "./menu";

/** The name sits in the middle, like the heading on a card. It takes the colour of its section. */
export function Header() {
  const pathname = usePathname();
  const link =
    "py-3 text-[20px] font-medium whitespace-nowrap decoration-2 underline-offset-7 hover:underline aria-[current]:underline";
  const row = "flex items-center gap-[clamp(18px,2.2vw,36px)] max-nav:hidden";
  return (
    <header className="relative z-3 grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-gutter py-4 max-nav:grid-cols-[minmax(0,1fr)_auto]">
      <nav aria-label="Main" className={row}>
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
            className={link}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <Link
        href="/"
        className="max-w-[min(100%,34vw)] truncate pt-0.5 pb-2.5 invite text-[42px] leading-none max-nav:max-w-full"
      >
        <Wordmark />
      </Link>
      <div className={`${row} justify-end`}>
        <a href={phoneHref} className={`${link} max-xl:hidden`}>
          {site.contact.phone}
        </a>
        <Link
          href={bookHref()}
          aria-current={pathname === "/book" ? "page" : undefined}
          className={link}
        >
          {site.booking.label}
        </Link>
      </div>
      <Menu />
    </header>
  );
}
