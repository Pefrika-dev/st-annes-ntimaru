# St. Anne’s Ntimaru — website proposal

A complete, mobile-first website proposal for **St. Anne’s Ntimaru Junior Academy** in Bwirege West, Ntimaru Division, Kuria East, Migori County, Kenya.

Built by [Thomas Hondo Chacha](https://www.thomashondochacha.co.ke) as an unsolicited proposal. There is no invoice and no content in this site that has not come from the school profile supplied for the presentation.

## Live site

https://st-annes-ntimaru.vercel.app/

Print-ready school overview: `https://st-annes-ntimaru.vercel.app/st-annes-school-overview.pdf`

## Run locally

No build step and no dependencies. Open `index.html` directly, or serve the folder:

```bash
npx serve .
```

To regenerate HTML after editing content in `scripts/`:

```bash
node scripts/build.js
```

## Editable placeholders

All school-supplied items still pending are centralised in `scripts/lib.js` under `pending`:

- School Motto, Vision and Mission
- Official email and postal address
- Head Teacher / Director name and welcome message
- Updated enrolment, boarding confirmation and visiting hours
- Official Fee Structure PDF and Admission Form links

Search for `[Insert` in `scripts/` to find every placeholder. Each is rendered with a small “Awaiting school confirmation” note, so nothing invented is presented as fact.

## What is included

- Home with the school name, “Nurturing Excellence & Christian Values in Ntimaru, Migori County”, key stats bar, enrolment WhatsApp CTA and accurate GPS map.
- About Us with registered names, religious sponsorship, Ministry Directory baseline (196 learners, 8 classrooms, 24.5:1) and leadership placeholder.
- Academics & Alumni: Pre-Primary, Primary, JSS under CBC / CBE, plus alumni track record at Pangani Girls and Asumbi Girls (up to 84 KCSE points).
- Sports & Values: faith-based discipline, athletics and ball games representing Ntimaru Sub-County, including Group A county tournaments at Migori Primary.
- Admissions: Pre-Primary, Primary and JSS transfers, WhatsApp/call enquiry, document request buttons and PDF placeholders.
- Contact & Map: `tel:+254721366449`, WhatsApp using the same supplied number, GPS `-1.337777, 34.685851`, and editable contact placeholders.
- Site-wide developer credit.

## Honest-content notes

- No stock, AI-generated or unrelated school photographs are used.
- The alumni claims, enrolment figures and competition references come from the supplied profile; official documents can replace or support them when provided.
- WhatsApp uses `+254 721 366 449` because that is the only supplied contact number; change it in `scripts/lib.js` if the school uses a different WhatsApp line.
- No fee amounts, official forms, leadership names or email addresses have been invented.
