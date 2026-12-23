import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { menuPage } from "@/content/menu";
import { Header } from "@/components/layout/header";
import { HowLong } from "@/components/menu/how-long";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "The menu",
  description: "Every treatment, sorted by how long it needs before the day, with prices.",
};

export default function MenuPage() {
  return (
    <main id="main">
      <div className="bg-wine text-white">
        <Header />
      </div>
      <HowLong isDemo={isDemo} />
      <section className="grid items-center bg-lip text-white nav:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)]">
        <Photo
          image="laughing"
          sizes="(width < 901px) 100vw, 70vw"
          className="h-[clamp(420px,60vw,900px)]"
        />
        <div className="flex flex-col items-center gap-5.5 px-gutter py-gap text-center">
          <h2 className="invite text-[clamp(52px,6.2vw,96px)] leading-[0.9]">
            {menuPage.not.title}
          </h2>
          <ul className="flex flex-col gap-5.5">
            {menuPage.not.items.map((x) => (
              <li key={x} className="invite text-[clamp(30px,2.5vw,38px)] leading-[1.1]">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing {...menuPage.close} />
    </main>
  );
}
