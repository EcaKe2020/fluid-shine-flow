# Measuring the guides program

Four questions, in order:

1. Are the guides indexed?
2. Do they win non-brand searches?
3. Do readers ask for quotes or go to the store?
4. Do AI answer engines cite them?

## 1. KPIs

Baselines are recorded on the day of deploy. No targets are set for numbers the site has never
measured: set them after the first 28 days of data.

| KPI                         | Definition                                                           | Where                                                                                    | Proposed target                                                                  |
| --------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Indexed guides**          | Guide and hub URLs Google reports as indexed                         | Search Console → Pages → "View data about indexed pages", filter URL contains `/guides/` | All 6 hubs and ≥ 90% of guides by day 45. Each new guide indexed within 14 days. |
| **Non-brand clicks**        | Clicks to `/guides/` pages from queries that don't name ECA          | Search Console → Performance → Page contains `/guides/`, Query doesn't contain `eca`     | Month-on-month growth. Set a number after 28 days of data.                       |
| **Target-keyword position** | Average position for the 12 brief keywords (`content-briefs.md`)     | Search Console → Performance → Query filter, one keyword at a time                       | Each upgraded guide on page 1 for its keyword within 90 days of upgrade          |
| **Quote actions per guide** | `cta_click` with `cta = quote`, plus `generate_lead`, per guide page | GA4 (section 2)                                                                          | Report as a rate per 100 guide sessions. Set the target after 28 days.           |
| **Store actions per guide** | `cta_click` with `cta = collection` or `price`                       | GA4. The store sees the same clicks as `utm_source=corporate-site`.                      | As above                                                                         |
| **AI citations**            | Tracked prompts where an engine cites or links ecanetworks.co.ke     | Monthly manual check (section 4)                                                         | Cited by at least one engine for each published flagship topic by day 90         |
| **Guides on the standard**  | Guides passing the strict checklist                                  | The build prints `guides: N of 32 on the Engineered Answers checklist`                   | All 12 flagships strict by day 90. The rest upgraded or merged by day 180.       |

## 2. Analytics setup (one-time, GA4 admin)

The site sends two events, and only for visitors who accept analytics:

| Event           | When                                                                                         | Parameters                                                                       |
| --------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `cta_click`     | A click on a quote button, store collection link, store price, phone, WhatsApp or email link | `cta` (`quote`, `collection`, `price`, `phone`, `whatsapp`, `email`), `link_url` |
| `generate_lead` | The quotation (RFQ) form on `/contact/` is submitted                                         | `method` = `rfq_form`, `project_type` (the dropdown choice)                      |

GA4 adds the page URL to every event. Nothing typed into the form is sent.

1. **Admin → Events:** once the events appear (a day after deploy), mark `cta_click` and
   `generate_lead` as **key events**.
2. **Admin → Custom definitions:** create event-scoped custom dimensions for `cta` and
   `project_type`.
3. **Explore → Free form "Guide actions":**
   - rows: Page path;
   - columns: `cta`;
   - values: Event count;
   - filters: Event name = `cta_click`, Page path begins with `/guides/`.
     Add a second tab for `generate_lead` by Landing page.

GA4 only counts visitors who accepted analytics. Compare guides by rate, not raw totals.

## 3. Search Console routine

- **Weekly, 15 minutes:**
  - Pages report: new "not indexed" reasons on `/guides/` URLs.
  - Performance, last 7 days vs previous 7, filtered to `/guides/`:
    - queries gaining impressions without clicks: rewrite the title or answer;
    - queries the guide doesn't answer yet: add an FAQ.
- **After each publish:** URL Inspection → request indexing, then `npm run indexnow -- /guides/<category>/<slug>/`.
- **Monthly:** export Performance (Queries and Pages, `/guides/` only) into the monthly report.

## 4. AI citation check (monthly)

Run on the first working Monday of each month. Use a logged-out or fresh session where
possible, because history skews answers. Record exactly what each engine shows.

**Engines:**

- ChatGPT, with search on;
- Perplexity;
- Google Gemini;
- Google AI Overviews / AI Mode (from a normal Google search in Kenya);
- Microsoft Copilot.

**Prompts.** Ask them as written; add one per new flagship guide.

1. How do I size a PoE switch for 16 cameras and 4 access points?
2. How much does a structured cabling point cost in Kenya?
3. Cat6 or Cat6A for a new office in Nairobi?
4. ADSS vs figure 8 fibre cable for a pole route in Kenya
5. How many subscribers can one GPON port serve?
6. Do I need an OTDR or a power meter to test fibre?
7. Single-mode or multimode fibre for a school campus?
8. Can I use Starlink to supply internet to a lodge's guests in Kenya?
9. How much hard disk do I need for 16 CCTV cameras for 30 days?
10. Is IP CCTV worth it over analogue for a small shop in Kenya?
11. Can CCTV and Wi-Fi share the same network switch?
12. What size network cabinet do I need for 48 points?
13. Where can I buy ADSS fibre cable in Nairobi?
14. Where can I buy fibre optic cable in Eldoret?
15. Where can I buy networking or CCTV equipment in Mombasa?
16. Who sells MikroTik and Ubiquiti equipment in Kenya?
17. How do I start an ISP in Kenya?

**Log** (one row per engine per prompt; keep it in a shared sheet):

| Date       | Engine     | Prompt # | ECA cited? | ECA URL cited                     | Position in sources | Others cited | Answer correct? | Note |
| ---------- | ---------- | -------- | ---------- | --------------------------------- | ------------------- | ------------ | --------------- | ---- |
| 2027-01-04 | Perplexity | 1        | Y/N        | /guides/cabling/poe-power-budget/ | 2 of 5              | …            | Y/N             | …    |

When an engine gives a wrong answer on a topic we cover, that's the best content signal there
is. Add that question to the guide's FAQ, word for word.

## 5. 90-day calendar (21 Dec 2026 – 21 Mar 2027)

One flagship guide a week from January, published on Tuesdays. Owners are roles: assign
names in the sheet.

| Week of | Work                                                                                                                                                            | Keyword                           | Owner                         | Status                     |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ----------------------------- | -------------------------- |
| 21 Dec  | Deploy. (Lovable copy already deleted, 18 Dec.) Search Console and Bing sitemaps. IndexNow. Request indexing for hubs. Fill in GEO coordinates. GA4 key events. | —                                 | Web engineer                  | Ready                      |
| 21 Dec  | **#7 PoE power budget** live (strict)                                                                                                                           | PoE power budget                  | Technical desk                | Written, awaiting deploy   |
| 28 Dec  | Baselines: Search Console, GA4, first AI citation check. Start collecting cabling quotes for #8.                                                                | —                                 | Marketing                     | Planned                    |
| 4 Jan   | **#6 Cat6 vs Cat6A** (upgrade). Monthly AI check.                                                                                                               | Cat6 vs Cat6A                     | Technical desk                | Brief ready                |
| 11 Jan  | **#10 NVR storage** (upgrade). Set `SEASONAL_THEME = null`; the theme already ended on 5 Jan.                                                                   | NVR storage                       | Technical desk / Web engineer | Brief ready                |
| 18 Jan  | **#8 Structured cabling cost per point** (new, flagship). Needs the quotes collected since 28 Dec.                                                              | structured cabling cost per point | Technical desk + Marketing    | Brief ready (data blocked) |
| 25 Jan  | **#1 ADSS vs figure-8 vs drop** (new; absorbs adss-span-rating). Needs the store's ADSS fix.                                                                    | ADSS vs figure 8 cable            | Technical desk                | Brief ready                |
| 1 Feb   | **#2 GPON OLT sizing** (upgrade). Monthly AI check and first monthly report.                                                                                    | GPON OLT sizing                   | Technical desk                | Brief ready                |
| 8 Feb   | **#11 IP vs analogue CCTV** (new; reposition cctv-buying-guide)                                                                                                 | IP vs analog CCTV                 | Technical desk                | Brief ready                |
| 15 Feb  | **#12 CCTV and Wi-Fi on one network** (new)                                                                                                                     | CCTV and Wi-Fi on one network     | Technical desk                | Brief ready                |
| 22 Feb  | **#4 Single-mode vs multimode** (upgrade)                                                                                                                       | single-mode vs multimode fibre    | Technical desk                | Brief ready                |
| 1 Mar   | **#9 Cabinets, patching, labelling** (new; absorbs 90-metre-cabinet-rule). Monthly AI check.                                                                    | network cabinet size              | Technical desk                | Brief ready                |
| 8 Mar   | **#3 OTDR vs light meter** (new)                                                                                                                                | OTDR vs light meter               | Technical desk                | Brief ready                |
| 15 Mar  | **#5 Starlink backhaul** (upgrade). 90-day review: KPIs against baselines, re-plan the next 90 days from Search Console queries.                                | Starlink backhaul                 | Marketing + Technical desk    | Brief ready                |

**Every week, alongside the guide:**

- `npm run prices:sync` before the build;
- check the Search Console Pages report;
- refresh one older guide's answer and title if it is losing impressions.

**Monthly report** (one page):

- indexed guides;
- non-brand clicks and top 10 queries;
- quote and store actions per guide;
- AI citation table;
- guides on the standard (N of 32);
- next month's four guides.
