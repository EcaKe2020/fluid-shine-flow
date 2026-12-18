# Engineered Answers for Kenya: 12 content briefs

These are briefs for the twelve flagship guides, in three clusters:

| Cluster                         | Guides |
| ------------------------------- | ------ |
| A. Fibre, FTTH and ISP backhaul | 1–5    |
| B. Structured cabling and PoE   | 6–9    |
| C. CCTV and converged networks  | 10–12  |

Guide #7 (PoE power budget) is already written to the standard and is the model to copy.

**Read first**

- **Upgrade in place, don't duplicate.** Six topics already have a guide. Rewriting those
  at their current URL keeps whatever trust the URL has earned and avoids two pages competing.
  New URLs are used only where no guide exists. Where an older, thinner guide is absorbed, it
  301s to the new one (`guides-authoring.md` §5).
- **Keyword data:** no search-volume data was available. The Ahrefs account is on the free
  plan, and Search Console has no data yet because the guides aren't indexed. Keywords and
  long-tails below are **candidates**. Confirm them in Search Console (Performance → Queries)
  after 4–6 weeks of indexing, or in Google Keyword Planner, before rewriting titles around
  them.
- **The wedge:** CTS publishes no educational content. Smaller rivals rank with "cost in
  Kenya" tables that give no assumptions. Every brief therefore shows its working: assumptions,
  arithmetic, live store prices, and labelled market ranges with sources.
- **Prices:** store prices only through `{{TOKENS}}`. Any market range must be labelled
  "Indicative market range, Dec 2026" and come from real quotes collected for the guide. Where
  a brief needs data we don't have yet, it says **Collect**.
- **Added automatically by the page template**, so the briefs don't repeat them:
  - structured data: Article, FAQPage, BreadcrumbList, WebPage and ImageObject;
  - the store-collection link and the quotation CTA;
  - related-guide cards;
  - the trust bar.
- Titles, descriptions and answers below have been length-checked: title ≤ 60 characters,
  description 150–160 characters, answer 40–60 words.

---

## Cluster A: Fibre, FTTH and ISP backhaul

### 1. ADSS vs figure-8 vs drop cable

|                   |                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| URL               | `/guides/fibre/adss-vs-figure-8-aerial-cable/`. **New.** Absorbs `adss-span-rating`, which then 301s here, and takes its place in `SPEC_GUIDES.adss`.        |
| Keyword           | ADSS vs figure 8 cable                                                                                                                                       |
| Long-tails        | ADSS cable span rating · figure 8 fibre cable Kenya · ADSS cable price Kenya · fibre drop cable for FTTH · aerial fibre cable on power poles                 |
| SEO title (52)    | ADSS vs Figure 8 Cable: Aerial Fibre Choice in Kenya                                                                                                         |
| Description (156) | ADSS vs figure 8 vs drop cable for Kenyan pole routes: span ratings, which may hang near power lines, and current store prices for 6- to 48-core ADSS cable. |

**Answer (57 words)**

> ADSS cable is all-dielectric and self-supporting, so it can share poles with power lines and is sold by maximum span, such as 60, 80 or 100 metres. Figure-8 cable hangs from a built-in steel messenger, so it suits telecom-only poles and must be earthed. Drop cable is the light final run from the pole into the building.

**Outline**

- H2 The three cables compared (table)
- H2 ADSS: buying by span rating
  - H3 What "60 m span" means: the longest pole-to-pole gap at rated sag and load
  - H3 Clamps: tension clamps at dead-ends and angles, suspension on straight runs. Match the clamp range to the cable diameter.
- H2 Figure-8: when the steel messenger is worth it (and the earthing it needs)
- H2 Drop cable: the last run into the building
- H2 Worked example: a 2.4 km pole route
- H2 Aerial fibre checklist
- FAQ

**Table.** Columns: Cable, Strength member, Shares power poles?, Sold by, Typical use, Store price.
Rows: ADSS, mini-ADSS, figure-8, flat drop.
Price tokens:

- `{{ADSS_12CORE_60M_4KM}}`, `{{ADSS_48CORE_60M_4KM}}`, `{{ADSS_6CORE_MINI_80M_4KM}}`,
  `{{ADSS_8CORE_MINI_60M_4KM}}`;
- `{{DROP_2CORE_OUTDOOR_1KM}}`;
- clamps: `{{TENSION_CLAMP_PA500}}`, `{{TENSION_CLAMP_PA1500}}`, `{{DOWNLEAD_CLAMP}}`.

**Worked example** (example inputs): a 2.4 km route along a county road in Nakuru, with poles
about 60 m apart and the longest road crossing at 90 m.

- The longest span sets the rating, so choose ADSS rated for at least 90 m. A 60 m cable
  fails at the crossing even though most spans are 60 m.
- Length: 2,400 m route + 5% sag and slack (120 m) + 4 closures × 20 m service loops (80 m) =
  2,600 m. That's one 4 km drum, with the rest kept for repairs.
- Clamps: count dead-ends and angle poles for tension clamps, and straight poles for suspension.

**Checklist**

- [ ] Longest span measured, not estimated
- [ ] Pole owner's written permission and clearances (Kenya Power, the county or the road authority)
- [ ] Cable rated for that span
- [ ] Clamp range matches the cable diameter
- [ ] Earthing planned for any figure-8 cable
- [ ] Service loops at every closure
- [ ] Spare cores for growth

**FAQ**

- Can figure-8 cable go on power poles?
- What does "span 100 m" mean on an ADSS drum?
- How many cores does an FTTH feeder need?
- How far can a drop cable run?
- ADSS or underground duct: which costs less per km?

**Links:**

- in-text guides: `fiber-optic-cable-buying-guide`, `how-ftth-works-kenya`,
  `fusion-vs-mechanical-splicing`;
- collection: ADSS Cables.

**Collect:** cable diameter and weight for each stocked ADSS from its datasheet. **Blocker:** the
store must fix the 24-core ADSS name/URL span mismatch before that product is quoted.

### 2. GPON OLT sizing (upgrade `gpon-olt-sizing`)

|                   |                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/fibre/gpon-olt-sizing/`. **Upgrade in place.**                                                                                                   |
| Keyword           | GPON OLT sizing                                                                                                                                           |
| Long-tails        | how many ONUs per GPON port · GPON split ratio 1:32 vs 1:64 · 4 port vs 8 port GPON OLT · GPON OLT price Kenya · OLT 10G uplink                           |
| SEO title (55)    | GPON OLT Sizing: Ports, Splits and Subscribers in Kenya                                                                                                   |
| Description (153) | GPON OLT sizing for Kenyan FTTH: 2.5 Gbps per PON port shared by up to 64 homes, how to pick 1:32 or 1:64 splits, and HSGQ 4- vs 8-port OLT store prices. |

**Answer (55 words)**

> Size a GPON OLT from subscribers and the packages you sell, not from port count. Each PON port shares about 2.5 Gbps down and 1.25 Gbps up across its splitter tree, usually 1:32 or 1:64. Divide each port's capacity by peak demand, choose the split, then add spare ports and a 10G uplink for growth.

**Outline**

- H2 What one PON port carries: 2.488 Gbps down and 1.244 Gbps up, shared
- H2 Split ratio vs optical budget (table)
  - H3 Class B+ optics: 28 dB budget; C+: 32 dB
  - H3 Splitter loss: about 17 dB at 1:32 and about 21 dB at 1:64 (check the splitter datasheet)
- H2 Uplinks and the core router
- H2 4-port, 8-port or OLT stick
- H2 Worked example: a 400-home estate
- H2 OLT sizing checklist
- FAQ

**Table.** Columns: Split, Homes per port, Splitter loss, Budget left for fibre and splices
(B+), Bandwidth per home at full load. Rows: 1:16, 1:32, 1:64.

**Worked example** (example inputs): an estate in Kitengela with 400 homes and 60% take-up in
year one (240 subscribers), selling a 20 Mbps package.

- Ports: at 1:64, 4 ports cover 256 homes; at 1:32 the estate needs 8.
- Per port: 2,488 Mbps ÷ 64 = 39 Mbps per home if every home pulls at once, so a 20 Mbps
  package fits.
- Uplink: 240 × 20 Mbps × an assumed 30% peak concurrency = 1,440 Mbps, which needs a 10G
  uplink.
- Product: the 8-port OLT leaves room for a second phase. Use `{{HSGQ_GPON_OLT_8PORT}}` vs
  `{{HSGQ_GPON_OLT_4PORT}}`, with `{{HSGQ_ONU_X100}}` and `{{HSGQ_SFP_10G_BIDI_20KM}}`.

**Checklist**

- [ ] Subscriber forecast for 3 years
- [ ] Peak package and concurrency assumption written down
- [ ] Split ratio fits the optical budget
- [ ] Spare PON ports
- [ ] 10G uplink and SFPs
- [ ] ONU compatibility (OMCI) confirmed with the OLT vendor
- [ ] Power backup for OLT and core

**FAQ**

- How many customers can one GPON port serve?
- 1:32 or 1:64?
- Do I need a 10G uplink from day one?
- Can I mix ONU brands on one OLT?
- GPON or EPON for a small ISP?

**Links:**

- in-text guides: `how-ftth-works-kenya`, `gpon-olt-stick`, `gpon-vs-gepon-kenya`;
- collection: HSGQ.

### 3. OTDR vs light meter

|                   |                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/fibre/otdr-vs-light-meter/`. **New.**                                                                                                            |
| Keyword           | OTDR vs light meter                                                                                                                                       |
| Long-tails        | OTDR price Kenya · optical power meter and light source · fibre link loss test · how to read an OTDR trace · fibre testing tools for FTTH                 |
| SEO title (51)    | OTDR vs Light Meter: Which Fibre Test Kit for Kenya                                                                                                       |
| Description (153) | OTDR vs optical power meter for Kenyan fibre crews: what each test proves, a loss budget worked for a 12 km link, and which kit an FTTH team needs first. |

**Answer (57 words)**

> An optical power meter and light source measure total loss from end to end, the figure most acceptance tests need. An OTDR shows where loss happens along the route: each splice, connector, bend and break, with its distance. Certify links with the meter pair; use an OTDR to find faults and document long or heavily spliced routes.

**Outline**

- H2 Two questions, two tools (table)
- H2 Power meter and light source: proving a link passes
- H2 OTDR: finding where the loss is
  - H3 Launch cables and dead zones
  - H3 Reading a trace: splices, connectors, bends, the end
- H2 Worked example: a loss budget for a 12 km link
- H2 Which kit to buy first
- H2 Fibre test checklist
- FAQ

**Table.** Columns: Tool, Measures, Finds the fault's location?, Typical use, Skill needed.
Rows: visual fault locator, power meter + light source, OTDR.

**Worked example** (TIA-568 maximum planning values): a 12 km single-mode link with 6 splices
and 2 connector pairs.

- Fibre: 12 × 0.5 dB = 6.0 dB
- Splices: 6 × 0.3 dB = 1.8 dB
- Connectors: 2 × 0.75 dB = 1.5 dB
- Total: a **9.3 dB maximum**. A measured 6.1 dB passes. A reading of 12 dB means "find the
  fault with the OTDR".

**Checklist**

- [ ] Clean and inspect every connector before testing
- [ ] Reference the meter with your own test cords
- [ ] Test at 1310 and 1550 nm
- [ ] Use launch and receive cables with the OTDR
- [ ] Save traces with route and fibre number
- [ ] Record results against the loss budget

**FAQ**

- Do I need an OTDR for FTTH drops?
- What is an acceptable splice loss?
- Why test at two wavelengths?
- Can an OTDR measure total loss?
- How often should test gear be calibrated?

**Links:**

- in-text guides: `how-to-use-fusion-splicer`, `fusion-vs-mechanical-splicing`,
  `single-mode-vs-multimode`;
- collection: Fibre Optics Solutions;
- price: `{{FUSION_SPLICER_AI9}}` in the "kit to buy" section.

**Collect:** whether the store sells OTDRs, power meters and VFLs. Add tokens for them before
writing the "which kit" section; otherwise link the collection.

### 4. Single-mode vs multimode (upgrade `single-mode-vs-multimode`)

|                   |                                                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/fibre/single-mode-vs-multimode/`. **Upgrade in place.** The current page is a 195-word stub.                                                          |
| Keyword           | single-mode vs multimode fibre                                                                                                                                 |
| Long-tails        | OS2 vs OM3 vs OM4 · multimode fibre distance 10G · single mode fibre cable price Kenya · can you mix single mode and multimode · fibre for a building backbone |
| SEO title (53)    | Single-Mode vs Multimode Fibre: Which to Use in Kenya                                                                                                          |
| Description (152) | Single-mode vs multimode fibre in Kenya: OS2 runs 10G for 10 km and more, OM3 and OM4 reach 300 to 400 m at 10G. Which to pull for campus, ISP and FTTH.       |

**Answer (54 words)**

> Choose single-mode (OS2) for anything that leaves a building and for most new installs: it carries 10 Gbps and faster over kilometres, and Kenyan ISP and FTTH networks run on it. Multimode (OM3 or OM4) suits short links inside a building or data room, up to about 300 to 400 metres at 10 Gbps.

**Outline**

- H2 The difference in one table
- H2 Why single-mode became the default
- H2 Where multimode still makes sense
- H2 Optics: matching SFPs to the fibre
- H2 Worked example: a three-building campus
- H2 Choosing fibre: checklist
- FAQ

**Table.** Columns: Type, Core, 10G reach, Typical optic, Best for.

| Type | Core    | 10G reach           | Typical optic    | Best for           |
| ---- | ------- | ------------------- | ---------------- | ------------------ |
| OS2  | 9 µm    | 10 km (LR) and more | 10GBASE-LR, BiDi | Everything outside |
| OM3  | 50 µm   | 300 m               | 10GBASE-SR       | Data rooms         |
| OM4  | 50 µm   | 400 m               | 10GBASE-SR       | Data rooms         |
| OM1  | 62.5 µm | 33 m                | Legacy           | Replace            |

**Worked example** (example inputs): a school campus in Machakos with three buildings 250 m,
420 m and 600 m from the main cabinet.

- The 600 m link rules out multimode at 10G, so use OS2 everywhere: one cable type, one spares
  kit.
- BiDi optics (`{{HSGQ_SFP_10G_BIDI_20KM}}`) need one core per link, which saves cores in the
  cable.

**Checklist**

- [ ] Longest link length
- [ ] Speed needed in 10 years
- [ ] Optics cost per link
- [ ] Connector type (LC/SC) matches the patch panels
- [ ] Never patch single-mode into multimode

**FAQ**

- Can single-mode and multimode be joined?
- Is multimode cheaper overall?
- What colour is each jacket?
- Which fibre do Kenyan ISPs use?

**Links:**

- in-text guides: `fiber-optic-cable-buying-guide`, `otdr-vs-light-meter`,
  `how-ftth-works-kenya`;
- collection: Fibre Optics Solutions.

### 5. Starlink backhaul for ISPs and lodges (upgrade `starlink-isp-backhaul`)

|                   |                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/starlink/starlink-isp-backhaul/`. **Upgrade in place.**                                                                                          |
| Keyword           | Starlink backhaul                                                                                                                                         |
| Long-tails        | Starlink for WISP Kenya · Starlink for lodges and camps · share Starlink with many users · Starlink business plan Kenya · Starlink with MikroTik failover |
| SEO title (53)    | Starlink Backhaul for ISPs, Lodges and Camps in Kenya                                                                                                     |
| Description (151) | Starlink backhaul for Kenyan WISPs, lodges and camps: sizing users to measured speed, failover to fibre or LTE, 24-hour power and the licence you need.   |

**Answer (55 words)**

> Starlink can backhaul a small WISP, lodge or camp network where fibre does not reach, but treat it as one shared link whose speed varies. Size users to the throughput you measure on site, put a router in front for bandwidth control and failover, and check Starlink's terms and Communications Authority licensing before selling access.

**Outline**

- H2 When satellite backhaul makes sense
- H2 Measure before you sell: a week of peak-hour tests
- H2 The router in front: queues, captive portal, failover (table of options)
- H2 Power for 24-hour service
- H2 Licensing and terms
- H2 Worked example: a 30-room lodge
- H2 Backhaul checklist
- FAQ

**Table.** Columns: Option, Role, Fails over to, Notes. Rows: Starlink alone, Starlink + LTE
failover, Starlink + fibre, two Starlink kits load-balanced.

**Worked example** (example inputs): a lodge in the Maasai Mara with 30 rooms and 10 staff
devices.

- Measured evening throughput: 80 Mbps down. This is an example; measure your own.
- Demand: 40 users × 30% concurrency × 3 Mbps = 36 Mbps, which fits.
- Router: `{{ROUTER_UBIQUITI_EDGEROUTER_X}}`.
- Power:
  - the kit's draw from Starlink's published specification × 24 h, plus the router;
  - size the backup from that total (`{{POWER_STATION_1KWH}}` as one option);
  - link `router-power-backup-kenya` for the method.

**Checklist**

- [ ] Clear view of the sky (obstruction check in the Starlink app)
- [ ] Week of peak-hour speed tests
- [ ] Per-user limits set
- [ ] Failover tested
- [ ] Backup power sized from measured draw
- [ ] CA licence status checked before charging users
- [ ] Starlink plan terms allow your use

**FAQ**

- How many users can one Starlink kit serve?
- Is it legal to resell Starlink in Kenya?
- Can Starlink run on solar?
- What happens in heavy rain?
- Starlink or a fibre link: which is cheaper per user?

**Links:**

- in-text guides: `starlink-kenya-price`, `nfp-license-kenya`, `router-power-backup-kenya`;
- collection: Wireless Devices;
- kit price via `{{STARLINK_STANDARD_KIT}}`, which was out of stock at the last price check.
  The page says so automatically.

**Collect:** Starlink's current Kenya plan names and terms from starlink.com at the time of
writing. Cite the page; don't paraphrase prices from memory.

---

## Cluster B: Structured cabling and PoE

### 6. Cat6 vs Cat6A (upgrade `cat6-vs-cat6a-kenya`)

|                   |                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/cabling/cat6-vs-cat6a-kenya/`. **Upgrade in place.** Needs a table, a worked example and a checklist.                                          |
| Keyword           | Cat6 vs Cat6A                                                                                                                                           |
| Long-tails        | Cat6 cable price Kenya · Cat6A for Wi-Fi 6 access points · Cat6 10G distance · Cat6 vs Cat6A cost difference · outdoor Cat6 cable                       |
| SEO title (54)    | Cat6 vs Cat6A: Which Network Cable to Install in Kenya                                                                                                  |
| Description (151) | Cat6 vs Cat6A for Kenyan offices and schools: Cat6 runs 10G only to 55 m, Cat6A to the full 100 m. Cost per point, PoE heat and when each one pays off. |

**Answer (57 words)**

> Cat6 carries 1 Gbps over the full 100-metre channel but 10 Gbps only to about 55 metres. Cat6A carries 10 Gbps over the full 100 metres and runs cooler in large PoE bundles. Cat6 is enough for most desks; choose Cat6A for access point runs, server rooms and links expected to need 10G during the cabling's life.

**Outline**

- H2 The difference in numbers (table)
- H2 When Cat6 is enough
- H2 When Cat6A pays: access points, PoE bundles, 10G
- H2 Indoor, outdoor and the CCA trap
- H2 Worked example: a 60-point office, mixed
- H2 Cable choice checklist
- FAQ

**Table.** Columns: Category, Bandwidth, 10G reach, Conductor size, Bundle heat with PoE,
Store price. Rows: Cat5e, Cat6, Cat6A.
Prices: `{{CAT6_UTP_INDOOR}}`, `{{CAT6_UTP_OUTDOOR}}`. Cat6A has no token yet.

**Worked example** (example inputs): a 60-point office in Upper Hill.

- 52 desk points run on Cat6; 8 access point runs on Cat6A.
- Cost difference = 8 runs × average length × the per-metre price difference.

**Checklist**

- [ ] Solid copper, not CCA
- [ ] Every run ≤ 90 m permanent link
- [ ] Outdoor-rated jacket outside
- [ ] Same category for cable, jacks and patch panel
- [ ] Certification test report included in the quote

**FAQ**

- Will Cat6 run 10 Gbps?
- Is Cat6A worth it for a small office?
- Can I mix Cat6 and Cat6A?
- What is CCA cable?
- Does outdoor cable need a different jacket?

**Links:**

- in-text guides: `poe-power-budget`, `structured-cabling-cost-per-point`,
  `cabinet-patching-labelling`;
- collection: Structured Cabling.

**Collect:**

- the pack length of the `CAT6_UTP_INDOOR` product (the store price is per pack) before any
  per-metre arithmetic;
- a Cat6A store product, to add a token.

### 7. PoE power budget: done

`/guides/cabling/poe-power-budget/`, `qa: "strict"`, updated 18 December 2026. The reference
implementation contains:

- the IEEE af/at/bt table;
- per-port limits and allocation modes;
- a worked example: an Eldoret school with 20 devices, D-Link 193 W vs 370 W budgets, backup
  runtime;
- cable and CCA notes, a 7-item checklist and 5 FAQs;
- store prices by token, and D-Link, Ethernet Alliance and Microchip sources.

### 8. Structured cabling cost per point (flagship)

|                   |                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/cabling/structured-cabling-cost-per-point/`. **New.** This is the page the "cost in Kenya" competitors rank with.                                           |
| Keyword           | structured cabling cost per point                                                                                                                                    |
| Long-tails        | network point installation cost Kenya · data point installation cost Nairobi · structured cabling quotation Kenya · Cat6 point price · how to compare cabling quotes |
| SEO title (53)    | Structured Cabling Cost per Point in Kenya, Explained                                                                                                                |
| Description (150) | Structured cabling cost per point in Kenya: what a Cat6 point includes, indicative KSh ranges for Dec 2026, and a 40-point office priced line by line.               |

**Answer (52 words)**

> A structured cabling point is priced as materials plus labour: the cable run, outlet and faceplate, patch panel port, patch cords, containment, termination and testing. Run length and cable grade move the price most. Compare quotes on the same average run, the same cable grade and whether certification test reports are included.

**Outline**

- H2 What "one point" includes (table of line items)
- H2 Indicative cost per point, Dec 2026 (`priceLabel: "Indicative market range, Dec 2026"`)
- H2 What moves the price: run length, grade, containment, height, after-hours work
- H2 Worked example: a 40-point office in Westlands
- H2 Comparing three quotes
- H2 Quote checklist
- FAQ

**Tables**

1. Line items: Item, Per point, Price source. Sources are store tokens or labelled ranges.
2. Quote comparison: Includes, Quote A, Quote B, Quote C. Rows: cable grade, average run,
   containment, patch cords, labelling, test reports.

**Worked example** (example inputs): a 40-point office in Westlands with an average run of 35 m.

- Cable: 40 × 35 m = 1,400 m, plus 10% waste = 1,540 m. That's 6 boxes if the store sells
  305 m boxes (**confirm the pack length**).
- Ports: 40 keystone jacks at the desks and 2 × 24-port patch panels (48 ports, 8 spare).
- Parts: 40 faceplates and 80 patch cords.
- Labour and testing: per-point rate × 40.

**Checklist**

- [ ] Average run length stated
- [ ] Cable grade and brand stated (no CCA)
- [ ] Containment included or excluded
- [ ] Labelling scheme included
- [ ] Test report per link included
- [ ] Warranty terms in writing
- [ ] Price valid until a stated date

**FAQ**

- How much does one network point cost in Kenya?
- Why do quotes differ so much?
- Is trunking included?
- Do I need test reports?
- How long does a 40-point job take?

**Links:**

- in-text guides: `cat6-vs-cat6a-kenya`, `cabinet-patching-labelling`, `poe-power-budget`;
- collection: Structured Cabling;
- a strong quote CTA: "send your floor plan for a per-point quotation".

**Collect (blocks publishing):**

1. Per-point labour rates. Use ECA's own installation rates if the business will publish
   them, or at least three written quotes from Nairobi installers and one from Eldoret, for
   the same 40-point specification.
2. Store tokens for keystone jacks, faceplates, patch panels and patch cords.

Don't publish the indicative section until item 1 exists. Without it, the page is just
another unsourced KSh table.

### 9. Cabinets, patching and labelling

|                   |                                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/cabling/cabinet-patching-labelling/`. **New.** Absorbs `90-metre-cabinet-rule`, which then 301s here. Update the link in `poe-power-budget` and wherever else the build points. |
| Keyword           | network cabinet size                                                                                                                                                                     |
| Long-tails        | 9U vs 12U vs 42U cabinet · wall mount network cabinet Kenya · patch panel labelling · TIA-606 labelling · cable management for patch panels                                              |
| SEO title (53)    | Network Cabinet Size, Patching and Labelling in Kenya                                                                                                                                    |
| Description (158) | Network cabinet size, patching and labelling for Kenyan offices: count rack units for a 48-point floor, keep runs under 90 m, and label every link to TIA-606.                           |

**Answer (57 words)**

> Size a network cabinet by counting rack units for today's patch panels, switches, cable managers and power, then add at least a quarter spare. Place it within 90 metres of cable route from every outlet it serves. Label both ends of every link with the same ID, following TIA-606, so any outlet traces to its panel port.

**Outline**

- H2 Counting rack units (1U = 44.45 mm; table)
- H2 Wall-mount or floor-standing, and depth
- H2 Placing the cabinet: the 90 metre rule (content moved from the old guide)
- H2 Patching that stays tidy: panel–manager–switch layout, cord lengths
- H2 Labelling to TIA-606: one ID at both ends
- H2 Worked example: a 48-point floor
- H2 Cabinet checklist
- FAQ

**Table.** Columns: Item, Rack units, Quantity, Subtotal.

**Worked example** (example inputs):

- Patch panels: 2 × 24-port = 2U
- Cable managers: 2U
- Switch: 48-port = 1U
- Router: 1U
- PDU: 1U
- Shelf for ONT or NVR: 2U
- Total: 9U, plus a quarter spare = 11.25, so a **12U** cabinet, 600 mm deep if an NVR sits
  inside.

**Checklist**

- [ ] Every outlet within 90 m of cable route
- [ ] RU count with spare
- [ ] Depth fits the deepest device
- [ ] Ventilation or fans
- [ ] Earth bonding
- [ ] Labels printed, not handwritten
- [ ] As-built record of outlet-to-port mapping handed over

**FAQ**

- What size cabinet for 24 points?
- 9U or 12U?
- Where should the cabinet go?
- What does a good label say?
- Do I need a cable manager for every panel?

**Links:**

- in-text guides: `structured-cabling-cost-per-point`, `poe-power-budget`,
  `cat6-vs-cat6a-kenya`;
- collection: Structured Cabling.

**Collect:** cabinet products and tokens from the store (9U, 12U, 42U).

---

## Cluster C: CCTV and converged networks

### 10. NVR storage sizing (upgrade `nvr-storage-sizing`)

|                   |                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/security/nvr-storage-sizing/`. **Upgrade in place.** The current page is a 196-word stub.                                                        |
| Keyword           | NVR storage                                                                                                                                               |
| Long-tails        | how many TB for 16 cameras 30 days · CCTV hard disk size calculator · H.265 vs H.264 storage · surveillance hard drive Kenya · NVR RAID for CCTV          |
| SEO title (53)    | NVR Storage: How Many TB for 30 Days of CCTV in Kenya                                                                                                     |
| Description (153) | NVR storage for 30 days of CCTV: 16 cameras at 4 Mbps need about 21 TB. Bitrate table for 2 MP to 8 MP, H.265 savings and drive choices for Kenyan sites. |

**Answer (57 words)**

> Storage equals bitrate times recording time times cameras. One camera at 4 Mbps recording around the clock uses about 43 GB a day, so 16 cameras for 30 days need about 21 TB before any RAID. Set H.265 and motion or event recording to cut that, and size from the bitrate you configure, not the camera's maximum.

**Outline**

- H2 The formula: GB per day = Mbps × 10.8
- H2 Bitrate by resolution and codec (table)
- H2 Continuous, motion or event recording
- H2 Drives: surveillance-rated disks, bays and RAID
- H2 Worked example: 16 cameras for 30 days
- H2 Storage checklist
- FAQ

**Table.** Columns: Resolution, Example bitrate H.264, Example bitrate H.265, GB per day
(H.265). Rows: 2 MP, 4 MP, 8 MP. Label the bitrates "example; read your configured bitrate".

**Worked example:**

- 4 Mbps × 86,400 s ÷ 8 = 43.2 GB a day per camera.
- 16 cameras × 30 days × 43.2 GB = 20.7 TB.
- So: 2 × 12 TB drives with no redundancy, or more with RAID. Show both.
- Camera example: `{{CAMERA_HIKVISION_4MP_COLORVU}}`.

**Checklist**

- [ ] Retention days agreed in writing
- [ ] Bitrate set on each camera, not left on maximum
- [ ] H.265 enabled where supported
- [ ] NVR bay count and maximum drive size checked
- [ ] Surveillance-rated drives
- [ ] Recorder on backup power

**FAQ**

- How long will a 4 TB drive record?
- Does H.265 halve storage?
- Motion recording or continuous?
- Do I need RAID?
- Why did my NVR overwrite footage early?

**Links:**

- in-text guides: `poe-power-budget`, `cctv-buying-guide-kenya`, `ip-vs-analog-cctv`;
- collection: Security Cameras.

**Collect:** hard drive and NVR tokens from the store.

### 11. IP vs analogue CCTV: total cost

|                   |                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/security/ip-vs-analog-cctv/`. **New.** Reposition `cctv-buying-guide-kenya` as the buying and installer guide, and link between the two.         |
| Keyword           | IP vs analog CCTV                                                                                                                                         |
| Long-tails        | IP camera vs analogue camera Kenya · DVR vs NVR cost · upgrade analog CCTV to IP · hybrid DVR · CCTV installation cost Kenya                              |
| SEO title (49)    | IP vs Analog CCTV: 5-Year Cost Compared for Kenya                                                                                                         |
| Description (153) | IP vs analog CCTV for Kenyan sites: the 5-year cost of an 8-camera system, what reusing coax saves, and when IP's PoE cabling and sharper detail pay off. |

**Answer (58 words)**

> Analogue HD cameras with a DVR usually cost less to buy, especially where coax is already in place. IP cameras with an NVR cost more per camera but run on standard network cabling with PoE, record sharper detail and add analytics. Over five years, cabling, storage, power and maintenance decide the total cost more than camera prices do.

**Outline**

- H2 What actually differs (table)
- H2 The five-year cost lines: hardware, cabling, labour, power, storage, maintenance
- H2 Reusing coax: hybrid recorders
- H2 Worked example: an 8-camera shop in Nakuru, both ways
- H2 Choosing checklist
- FAQ

**Tables**

1. Feature comparison.
2. Five-year cost: Line, Analogue, IP. Store items by token. Any market range gets the
   indicative label. Power cost uses the reader's own tariff from their Kenya Power bill,
   with no assumed tariff.

**Checklist**

- [ ] Existing coax condition tested
- [ ] Resolution needed at the furthest point
- [ ] Recording retention agreed
- [ ] PoE budget if IP
- [ ] Remote viewing needs
- [ ] Spare channels for growth

**FAQ**

- Is IP CCTV worth the extra cost?
- Can I add IP cameras to my DVR?
- Which uses more power?
- Which is easier to expand?
- Does IP need internet to work?

**Links:**

- in-text guides: `nvr-storage-sizing`, `poe-power-budget`, `cctv-buying-guide-kenya`;
- collection: Security Cameras;
- token: `{{CAMERA_HIKVISION_4MP_COLORVU}}`.

**Collect:** an analogue camera and DVR token, and an NVR token; installer labour per camera
from real quotes.

### 12. CCTV and Wi-Fi on one network

|                   |                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL               | `/guides/cabling/poe-cctv-wifi-design/`. **New.**                                                                                                             |
| Keyword           | CCTV and Wi-Fi on one network                                                                                                                                 |
| Long-tails        | can CCTV and WiFi share a switch · VLAN for CCTV cameras · PoE switch for cameras and access points · school network design Kenya · separate network for CCTV |
| SEO title (54)    | CCTV and Wi-Fi on One Network: Cabling Design in Kenya                                                                                                        |
| Description (157) | Run CCTV and Wi-Fi on one cabling system: separate VLANs, one PoE budget, 90 m runs and spare ports. A 24-camera, 8-AP school design for Kenya, step by step. |

**Answer (57 words)**

> Cameras and Wi-Fi access points can share one structured cabling system and even one PoE switch if each gets its own VLAN, the PoE budget covers both at full draw, and recording traffic stays off the guest network. Run Cat6 to every camera and access point position, home-run each cable to the cabinet and leave spare ports.

**Outline**

- H2 One cabling system, separate networks
- H2 VLAN plan (table)
- H2 One PoE budget for cameras and access points
- H2 Where the NVR sits and what it pulls across the switch
- H2 Worked example: a school with 24 cameras and 8 access points
- H2 Design checklist
- FAQ

**Table.** Columns: VLAN, Purpose, Devices, Reaches the internet? Rows: 10 staff, 20 cameras
(no internet), 30 students/guests, 99 management.

**Worked example** (example inputs): a school in Eldoret.

- Cameras: 24 × 7 W = 168 W. Access points: 8 × 18 W = 144 W. Total 312 W; with 20% headroom,
  374 W.
- The 374 W target is just above a 370 W budget, so use two switches or a larger budget. This
  is the kind of call the PoE guide teaches.
- Recording: 24 × 4 Mbps = 96 Mbps into the NVR, which fits comfortably on a gigabit port.

**Checklist**

- [ ] Separate VLANs
- [ ] Cameras blocked from the internet unless needed
- [ ] PoE budget covers both device types at full draw
- [ ] NVR on the camera VLAN
- [ ] Every run ≤ 90 m
- [ ] 20% spare ports
- [ ] One labelling scheme for all outlets

**FAQ**

- Can cameras and Wi-Fi share a switch?
- Do cameras need their own internet connection?
- Will CCTV slow down Wi-Fi?
- How many access points for a classroom block?
- One switch or two?

**Links:**

- in-text guides: `poe-power-budget`, `cat6-vs-cat6a-kenya`, `nvr-storage-sizing`;
- collection: Structured Cabling.
