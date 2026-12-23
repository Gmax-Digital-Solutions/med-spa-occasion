import type { Metadata } from "next";
import Link from "next/link";
import { bookHref } from "@/config/site";
import { occasions, occasionsPage, type Occasion } from "@/content/occasions";
import { Header } from "@/components/layout/header";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "Occasions",
  description:
    "Weddings, reunions, first dates, birthdays, or no reason at all: when to start, and what people usually ask for.",
};

/** How each card is propped against its photo. Tall photos share the row; wide ones fill it. */
const looks: Record<string, { bg: string; photo: string; card: string; sizes: string }> = {
  wedding: {
    bg: "bg-blush",
    photo: "nav:col-[1/8]",
    card: "nav:col-[7/12]",
    sizes: "(width < 901px) 100vw, 58vw",
  },
  reunion: {
    bg: "bg-night",
    photo: "nav:col-[6/13]",
    card: "nav:col-[2/7]",
    sizes: "(width < 901px) 100vw, 58vw",
  },
  "no-reason": {
    bg: "bg-petal",
    photo: "nav:col-[1/13]",
    card: "nav:col-[2/7]",
    sizes: "(width < 901px) 170vw, 100vw",
  },
};
const under: Record<string, { bg: string; photo: string }> = {
  "first-date": { bg: "bg-wine", photo: "h-[clamp(360px,54vw,860px)]" },
  birthday: { bg: "bg-petal", photo: "h-[clamp(360px,58vw,900px)]" },
};

export default function OccasionsPage() {
  return (
    <main id="main">
      <section className="bg-lip text-white">
        <Header />
        <div className="flex flex-col items-center gap-11 px-gutter pt-[clamp(56px,7vw,104px)] pb-gap text-center">
          <h1 className="max-w-[7em] invite text-cover leading-[0.92] tracking-[-0.03em]">
            {occasionsPage.title}
          </h1>
          <p className="max-w-[26em] text-lead">{occasionsPage.lead}</p>
          <nav
            aria-label="Occasions on this page"
            className="flex flex-wrap justify-center gap-2.5"
          >
            {occasions.map((o) => (
              <a key={o.slug} href={`#${o.slug}`} className="pill-dark font-bold">
                {o.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {occasions.map((o) => {
        const wide = under[o.slug];
        if (wide)
          return (
            <section key={o.slug} id={o.slug} className={`${wide.bg} pb-gap`}>
              <Photo image={o.image} className={wide.photo} />
              <div className="mt-[clamp(-150px,-9vw,-60px)] flex justify-center px-5">
                <Card occasion={o} className="max-w-[620px]" />
              </div>
            </section>
          );
        const look = looks[o.slug] ?? looks.wedding;
        return (
          <section
            key={o.slug}
            id={o.slug}
            className={`${look.bg} max-nav:pb-gap nav:grid nav:grid-cols-12 nav:items-center`}
          >
            <Photo
              image={o.image}
              sizes={look.sizes}
              className={`h-[clamp(420px,112vw,760px)] nav:row-start-1 nav:h-[clamp(640px,66vw,980px)] ${look.photo}`}
            />
            <div className={`max-nav:-mt-18 max-nav:px-5 nav:row-start-1 ${look.card}`}>
              <Card occasion={o} />
            </div>
          </section>
        );
      })}

      <Closing {...occasionsPage.close} dark />
    </main>
  );
}

function Card({ occasion: o, className = "" }: { occasion: Occasion; className?: string }) {
  return (
    <div className={`relative w-full paper ${className}`}>
      <h2 className="invite text-[clamp(50px,5vw,78px)] leading-[0.92]">{o.name}</h2>
      <div className="mt-5 flex flex-col items-center gap-4.5">
        <p className="max-w-[21em] text-lead">{o.line}</p>
        <p className="max-w-[25em]">{o.text}</p>
        <div>
          <p className="invite text-note text-lip">{o.start}</p>
          <p className="mx-auto mt-1 max-w-[23em]">{o.usually}</p>
        </div>
        <Link href={bookHref(o.slug)} className="btn-lip">
          {o.button}
        </Link>
      </div>
    </div>
  );
}
