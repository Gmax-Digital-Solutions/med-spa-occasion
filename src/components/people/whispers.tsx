"use client";

import { useState } from "react";
import { people } from "@/content/people";

/** Questions people ask quietly. One answer at a time. */
export function Whispers() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto mt-[clamp(40px,4.4vw,64px)] flex max-w-[860px] flex-col gap-3.5">
      {people.whispers.items.map((x, i) => (
        <div key={x.ask}>
          <h3>
            <button
              type="button"
              aria-expanded={i === open}
              onClick={() => setOpen(i === open ? -1 : i)}
              className="w-full py-2.5 invite text-item aria-expanded:text-lip"
            >
              {x.ask}
            </button>
          </h3>
          {i === open && (
            <p className="unfold mx-auto mt-1 mb-4.5 max-w-[29em] text-[22px]">{x.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
