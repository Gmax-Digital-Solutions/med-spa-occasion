import Image from "next/image";
import Link from "next/link";
import { isDemo } from "@/config/env";
import { images } from "@/config/images";
import { bookHref, site } from "@/config/site";
import { home } from "@/content/home";
import { courses } from "@/content/menu";
import { priceText } from "@/lib/prices";
import { Fill } from "@/components/demo/company";
import { Evening } from "@/components/home/evening";
import { Header } from "@/components/layout/header";
import { Photo } from "@/components/ui/photo";

const favorites = courses
  .toReversed()
  .flatMap((c) => c.dishes)
  .filter((d) => d.allow);

export default function Home() {
  const { honest, menu, close } = home;
  return (
    <main id="main">
      <section className="relative flex min-h-[clamp(620px,100svh,900px)] flex-col bg-night text-white nav:min-h-[clamp(620px,min(68vw,100svh),1080px)]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={images.velvetSofa.src}
            alt={images.velvetSofa.alt}
            fill
            preload
            sizes="(width < 701px) 330vw, 100vw"
            className="object-cover"
            style={{ objectPosition: images.velvetSofa.focus }}
          />
          <div className="dusk-hero absolute inset-0" />
          <div data-m="lamp" className="lights-off absolute inset-0 opacity-0" />
        </div>
        <Header />
        <div className="relative flex flex-1 flex-col items-center justify-end px-gutter pt-32 pb-24 text-center nav:pb-[clamp(40px,4.4vw,64px)]">
          <h1 data-m="lit" className="invite text-hero tracking-[-0.035em]">
            <span className="max-phone:hidden">
              {home.title.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </span>
            <span className="phone:hidden">
              {home.titlePhone.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </span>
          </h1>
          <div data-m="lit" className="mt-[clamp(28px,3vw,44px)] flex flex-col items-center gap-6">
            <p className="text-lead">
              <Fill text={home.lead} />
            </p>
            <a href="#date" className="btn-lamp">
              {home.button}
            </a>
          </div>
        </div>
      </section>

      <Evening isDemo={isDemo} />

      <section className="bg-lip pt-gap text-center text-white">
        <h2 className="mx-auto max-w-[10.4em] px-gutter invite text-[clamp(54px,8.2vw,128px)] leading-[0.9]">
          {home.compliment}
        </h2>
        <Photo
          image="laughing"
          className="mt-[clamp(44px,5.4vw,84px)] h-[clamp(300px,48vw,860px)]"
        />
      </section>

      <section className="grid items-center bg-petal nav:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)]">
        <Photo
          image="consultation"
          focus="50% 50%"
          sizes="(width < 901px) 100vw, 57vw"
          className="aspect-7/6 max-h-[1000px] w-full"
        />
        <div className="flex flex-col items-center gap-7 px-gutter py-gap text-center">
          <h2 className="invite text-side">{honest.title}</h2>
          <p className="max-w-[23em] text-lead">{honest.lead}</p>
          <div className="mt-2 flex flex-col gap-5.5">
            {honest.promises.map((x) => (
              <div key={x.title}>
                <h3 className="invite text-note">{x.title}</h3>
                <p className="mx-auto mt-1 max-w-[25em]">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-white nav:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
        <Photo
          image="earring"
          sizes="(width < 901px) 100vw, 60vw"
          className="max-nav:h-[clamp(380px,100vw,620px)]"
        />
        <div className="px-[clamp(20px,3.4vw,52px)] py-gap text-center">
          <h2 className="invite text-[clamp(58px,6.6vw,100px)] leading-[0.9]">{menu.title}</h2>
          <ul className="mt-11 flex flex-col gap-8.5">
            {favorites.map((d) => (
              <li key={d.name}>
                <h3 className="invite text-small-item text-lip">{d.name}</h3>
                <p className="mx-auto mt-2 max-w-[22em]">{d.what}</p>
                <p className="mt-0.5 font-bold">
                  Allow {d.allow}. From {priceText({ price: d.price })}.
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-11">
            {isDemo && (
              <>
                {menu.sample}
                <br />
              </>
            )}
            <Link href="/menu" className="inline-block py-2.5 link">
              {menu.link}
            </Link>
          </p>
        </div>
        <Photo image="greenDoor" sizes="60vw" className="max-nav:h-[620px] max-phone:hidden" />
      </section>

      <section className="relative flex flex-col overflow-hidden bg-night text-center text-white max-phone:pt-gap phone:h-[clamp(640px,64vw,1200px)]">
        <h2 className="z-1 invite text-[clamp(66px,9.6vw,156px)] leading-[0.9]">
          <span className="phone:absolute phone:top-[34%] phone:right-[62.5%]">
            <span data-m="left" className="inline-block whitespace-nowrap">
              {close[0]}
            </span>{" "}
          </span>
          <span className="phone:absolute phone:top-[34%] phone:left-[64%]">
            <span data-m="right" className="inline-block whitespace-nowrap">
              {close[1]}
            </span>
          </span>
        </h2>
        <div className="max-phone:relative max-phone:mt-8 max-phone:h-[410px] phone:absolute phone:inset-0">
          <Image
            src={images.gardenSteps.src}
            alt={images.gardenSteps.alt}
            fill
            sizes="(width < 701px) 160vw, 100vw"
            className="object-cover"
            style={{ objectPosition: images.gardenSteps.focus }}
          />
          <div className="dusk-steps absolute inset-0 max-phone:hidden" />
        </div>
        <div className="z-1 max-phone:pt-8 phone:absolute phone:inset-x-0 phone:bottom-[clamp(28px,4vw,56px)]">
          <Link href={bookHref()} className="btn-lamp">
            {site.booking.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
