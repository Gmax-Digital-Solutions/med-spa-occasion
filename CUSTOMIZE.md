# Customizing this site for a clinic

Work down this list. Save a file and the running site updates by itself.

## 1. The clinic (`src/config/site.ts`)

Name, phone, address, hours and menu links. The logo is the name in text, so changing `name`
changes it everywhere.

**Booking:** `times` are the visits on offer, `closed` is the days of the week with none,
`holidays` is the dates closed every year, and `notice` is how many days ahead people must book.
Already using Boulevard, Zenoti, Vagaro or similar? Paste the link into `booking.url` and every
button goes there.

Without that link, a booking arrives as an email. Nothing checks whether that time is free, so
**somebody has to text each person back**.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `ruby`, `amethyst`, `emerald` or `sapphire`. For the client's own
brand, copy a block, rename it and change the values. `lip` is the bright color, and `night` and
`wine` are the dark ones. Then run `npm test`: it fails if any text would be hard to read.

The colors were taken from the first photo. If you replace that photo, take them from the new one.

## 3. Logo and typefaces

To use an image for the logo, change `Wordmark` in
`src/components/demo/company.tsx`. The browser tab icon is `src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in `src/app/layout.tsx`.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. Use photos
at least 2000 pixels wide. If a face gets cropped or covered on the home page, adjust `focus` for
that occasion in `src/content/occasions.ts`.

The first photo matters most. Pick one with a dark background, so the white headline is easy to
read and the lamp effect has something to light.

## 5. Treatments, timings and prices

- `src/content/menu.ts`: every treatment, sorted by how long it needs. Anything with an `allow`
  line also appears on the home page.
- `src/lib/plan.ts`: the rule behind the calendar. Talk 56 days before, try something new 28 days
  before, and nothing new in the last 14.
- `src/content/occasions.ts`: the five occasions. The home page, the Occasions page and the
  booking page share them. Each has its own advice on when to start, so keep it in line with the
  menu.

## 6. The team and the answers

- `src/content/people.ts`: the team, the first visit and the questions people whisper.
- `src/content/home.ts` and `src/content/book.ts`: the home page and the booking page.
- `src/content/privacy.ts`: what happens to people's details.

## Before a real clinic goes live

- [ ] Replace every sample: team, prices, phone number and address. Search `src` for "sample" and
      for `[`.
- [ ] The medical director checks every treatment, timing and answer in `menu.ts`, `plan.ts`,
      `occasions.ts` and `people.ts`. People will plan around them.
- [ ] Put real names, titles and license numbers on the team cards. A Florida health care lawyer
      checks these and the rest of the site against the state's advertising rules.
- [ ] The client confirms every promise: a free first visit, a clinician first every time, the
      person you meet first stays with you, prices in writing, no same-day discounts, a number
      somebody answers at night, a side door, and parking.
- [ ] Rewrite the lines that claim real experience, such as "We've had divorces, passport photos
      and one very large dog show", unless they're true.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Replace the photos with the clinic's own, with signed releases. See [CREDITS.md](CREDITS.md).
- [ ] A lawyer reviews `src/content/privacy.ts` and how the clinic handles what people send.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a
      booking.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the
      panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
