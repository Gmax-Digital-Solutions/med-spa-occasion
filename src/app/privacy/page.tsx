import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site asks for, who sees it, and how to have it deleted.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="bg-white">
      <Header />
      <div className="flex flex-col items-center gap-[clamp(36px,3.6vw,52px)] px-gutter pt-[clamp(48px,6vw,88px)] pb-gap text-center">
        <h1 className="invite text-cover tracking-[-0.03em]">{privacy.title}</h1>
        {privacy.sections.map((s) => (
          <section key={s.title}>
            <h2 className="invite text-[clamp(36px,3.6vw,52px)] leading-none text-lip">
              {s.title}
            </h2>
            <p className="mx-auto mt-2.5 max-w-[30em] text-[22px]">
              <Fill text={s.text} />
            </p>
          </section>
        ))}
        {isDemo && <p className="max-w-[34em]">{privacy.demo}</p>}
      </div>
    </main>
  );
}
