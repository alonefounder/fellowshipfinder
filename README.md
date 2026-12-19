# FellowshipFinder India — every real fellowship, matched to you, with the money spelled out

**Tagline (problem-first):** Indian students lose ₹50,000+ a year to unclaimed fellowships they never hear about, while fake "scholarship agents" charge fees for the same ones. FellowshipFinder lists only VERIFIED fellowships with source links, matches your profile, and shows the exact money and paperwork.

For **JioCoder** (submit by 20 Jan 2027 11:59pm IST, Member ID JCH26-VXDKLX). Hapi pattern (STEM2Connect gold): opportunity database + real-cost planning.

## Named user
Final-year science students in tier-2/3 cities (Hubballi, Nagpur, Bhopal) who don't have a placement cell telling them about research fellowships.

## What it does
1. Eligibility matching: enter degree, subject, stage (BSc/MS/PhD) → ranked list of fellowships you actually qualify for.
2. Money table: stipend, duration, allowances, last date — each row carries its source link, checked date included.
3. Cost plan: application fee, documents needed, and a family-sponsor UPI intent link for any application fee (the Hapi "family money" pattern, India-ised).
4. Deadline alerts: subscribe by email to the fellowships you match.

## Where it stops (honest limits)
- Static verified dataset first (20-30 fellowships, each source-linked); no scraping of live portals at demo time.
- Not a legal/financial advisor; amounts state what the source page says on the checked date.
- No login wall; demo mode (?demo=1) for judges.

## AI disclosure
Model only drafts the plain-language explanation line per fellowship; eligibility logic and money figures are deterministic from the dataset. Full disclosure in docs/writeup-draft.md.

## Stack (free tiers only)
Next.js + Vercel free · data/fellowships.json · no paid API.
