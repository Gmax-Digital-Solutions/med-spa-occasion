# Occasion: demo med spa website by GMAX Digital Solutions

Occasion is a **made-up** med spa in Coral Gables. This is a portfolio demo of a website for
Florida med spas, built so it can become a real one by editing a few files.

> **All content is sample data.** The team, prices, timings and contact details are invented, and
> the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

People don't go to a med spa to buy a treatment. They go because something is coming up. So the
site is an invitation: it asks what the occasion is and when, then counts back from that day.

- **Paper is square, and anything you can press is round.** That holds on every page.
- **Everything is centered**, the way an invitation is.
- **The colors come from the first photo:** the red sofa, the dark room and the lamp.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3050>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                  | Edit                       |
| ------------------------------------------ | -------------------------- |
| Name, phone, address, hours, booking times | `src/config/site.ts`       |
| Colors                                     | `src/config/palettes.ts`   |
| Photos                                     | `src/config/images.ts`     |
| Treatments, prices and how long they need  | `src/content/menu.ts`      |
| The five occasions                         | `src/content/occasions.ts` |
| Wording of every other page                | `src/content/*.ts`         |

## The interactive parts

- **What's the occasion?** (home): five to pick from. The photo and the question change.
- **When is it?** (home): pick a day on the calendar, or type it. The card counts back to when to
  come in, when to try something new and when to stop. It also says when it's too late.
- **How long have you got?** (menu): fades whatever there isn't time for.
- **Things people whisper** (who you'll meet): five questions people are shy about.
- **Kindly reply** (booking): the answers read as one sentence and fill in an invitation. The
  occasion and the date carry over from the page people came from. Only open days are offered,
  worked out in Florida time, and the server checks every answer again.

## Motion

The lamp comes on in the first photo, the plan counts back from the day, the photo changes with
the occasion, the two halves of the last question slide apart, and the page glides as you scroll.
Visitors who ask their device for less motion get none of it. See `src/components/motion`.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their clinic's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Rosewood&city=Naples&palette=emerald
```

`palette` is `ruby`, `amethyst`, `emerald` or `sapphire`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis
smooth scroll, Zod, and Resend for optional email. Vitest and ESLint for checks. There is no
database.

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                                  |
| `npm test`          | Checks colors, photos, dates, the plan, the menu and the form |
| `npm run typecheck` | Catches mistakes in the config and content files              |
| `npm run lint`      | Code checks                                                   |
| `npm run build`     | Builds the live version                                       |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Cormorant Upright and Alegreya Sans are used under the SIL
Open Font License (`src/fonts`).
