import Link from "next/link";
import { Header } from "@/components/layout/header";

export default function NotFound() {
  return (
    <main id="main" className="bg-lip text-white">
      <Header />
      <div className="flex flex-col items-center gap-9 px-gutter pt-[clamp(56px,7vw,104px)] pb-gap text-center">
        <h1 className="max-w-[7em] invite text-title tracking-[-0.03em]">Wrong party.</h1>
        <p className="max-w-[24em] text-lead">
          The link may be old. Nobody saw. The front door is this way.
        </p>
        <Link href="/" className="btn-lamp">
          Back to the start
        </Link>
      </div>
    </main>
  );
}
