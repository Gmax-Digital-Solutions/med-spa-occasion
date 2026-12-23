"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { bookHref, phoneHref, site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { useSwap } from "@/components/motion/use-swap";

/** The full-screen menu on phones and small tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();
  const button = "min-h-12 font-medium";

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className={button}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu m-0 h-dvh w-screen overflow-y-auto bg-lip text-white"
      >
        <div className="flex min-h-full flex-col px-gutter pt-4 pb-12">
          <div className="flex items-center justify-between gap-6">
            <span className="min-w-0 truncate pt-0.5 pb-2.5 invite text-[42px] leading-none">
              <Wordmark />
            </span>
            <button type="button" onClick={close} className={button}>
              Close
            </button>
          </div>
          <nav
            ref={links}
            aria-label="Menu"
            className="flex flex-1 flex-col items-center justify-center gap-2 py-6"
          >
            {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="pt-1.5 pb-3 invite text-[clamp(42px,14vw,56px)] leading-none"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="text-center">
            <Link href={bookHref()} onClick={close} className="btn-lamp">
              {site.booking.label}
            </Link>
            <p className="mt-5">
              Or call{" "}
              <a href={phoneHref} className="underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
