# Third Officer's Guide: App Outline (Draft v0.1)

> Status: **outline for review, nothing built yet.** Mark changes and I'll update before building.
> Icon draft: `design/icon.svg` (gold compass rose over a 3rd Officer shoulder board: one gold stripe and the deck diamond, on navy).

---

## 1. How it will be built

| Item | Plan |
|---|---|
| Type | **Offline-first app** (Progressive Web App). After the first install it never needs internet. |
| Install | Android: "Add to Home screen" gives a full-screen app with the icon. iPhone: Safari, Share, "Add to Home Screen". An **Android APK** can also be produced so you can sideload it with no internet at all. |
| Data storage | Everything stays **on the phone** (IndexedDB). No login, no cloud, no tracking. |
| Backup | **Export / Import a backup file** (JSON), so ticks, logs and inventories survive a phone change. Share it by email or USB when you have signal. |
| Print / PDF | Any checklist or record can be printed or saved as PDF for the ship's file or the Master's signature. |
| Bridge mode | **Night (red) mode** for night watches, a normal light mode and a dark mode. Large tap targets for use with gloves or in a rolling sea. |
| Search | One search box across all content: "liferaft", "CO2", "NAVTEX", "FAL 5", and so on. |
| Updates | When you have internet, the app updates itself. Your saved data is never touched. |

---

## 2. Home screen (the Dashboard)

- **Due now / due this week / overdue**: auto-calculated from the maintenance planner (for example, "Weekly GMDSS test due today", "Liferaft #2 service due in 23 days", "Fire drill overdue by 2 days").
- **Quick tiles** for the 13 sections below.
- **Quick actions**: Start handover, Log a drill, Issue beer, New port papers pack.
- **Pinned notes**: Master's standing orders, CO's preferences, your own reminders.
- **Ship profile** (set once): ship name, IMO, call sign, MMSI, flag, ship type (bulk, container, oil/chemical/gas tanker, etc.), GMDSS sea areas, number of lifeboats and liferafts. **The content adapts to the ship type**: tanker-only items (deck foam, inert gas, pump room) appear only on tankers.

---

## 3. Sections and subsections

### 3.1 Navigation
1. **Taking over the watch** (interactive checklist, per STCW Code A-VIII/2): position and course, traffic, Master's standing and night orders, equipment status, compass errors, weather, nav warnings, engine status, lights, and so on.
2. **Handing over the watch** (checklist, with a "do not hand over during a manoeuvre" rule).
3. **During the watch**: fix intervals by area (coastal, ocean, pilotage), compass error each watch (amplitude and azimuth), routine checks, log entries.
4. **Calling the Master**: when to call, per STCW and typical standing orders.
5. **Anchor watch, pilotage and port watch** checklists.
6. **Passage planning** (IMO Res. A.893): appraisal, planning, execution, monitoring; ECDIS checks (safety contour, alarms, route check).
7. **Chart and publication corrections**: Notices to Mariners routine, T&P, NAVAREA and NAVTEX handling, ENC update procedure.
8. **Arrival and departure**: pre-arrival and pre-departure bridge checklists, steering gear test, gyro and repeater check.
9. **Quick references (offline)**: COLREG rules summary, lights and shapes, sound signals, IALA buoyage A/B, flags (ICS), Morse, phonetic alphabet, SMCP phrases, beaufort scale, TRS rules.
10. **Emergency actions**: MOB (Williamson, Anderson, Scharnow turns), blackout, steering failure, collision, grounding, fire, abandon ship. Bridge-first-actions cards.

### 3.2 LSA (Life-Saving Appliances)
For **each appliance**: what it is, regulation references, carriage requirement, servicing intervals, a weekly/monthly inspection checklist and common PSC deficiencies.

**Regulation layers shown on every item:**
- SOLAS Chapter III (carriage, readiness, maintenance: Reg. 20; drills: Reg. 19)
- LSA Code (technical specifications)
- MSC.402(96): annual thorough examination and 5-yearly load test of lifeboats, rescue boats, davits and winches (in force since 2020)
- MSC.1/Circ.1206/Rev.1 (safety during drills, maintenance of lifeboats)
- USCG / US port expectations (Port State Control focus areas for foreign ships)
- Tanker-specific additions (for example, fire-protected lifeboats on tankers, SOLAS III/31)

**Item list (in order):**
1. Lifeboats (open, enclosed, free-fall, fire-protected); engines, sprinklers, air supply, equipment inventory
2. Davits, winches, falls (turn end-for-end at 30 months, renew at 5 years), on-load release gear, hydrostatic interlocks
3. Rescue boat and its launching appliance
4. Liferafts (throw-over and davit-launched), annual servicing, HRUs (disposable: 2-year expiry)
5. Marine evacuation systems (if fitted)
6. Lifebuoys: with light, with smoke signal, with line; number and position
7. Lifejackets (adult, child, infant), lights, whistles, retro-tape
8. Immersion suits and TPAs (pressure test every 3 years)
9. Pyrotechnics: rockets, hand flares, smoke signals, line-throwing apparatus; **expiry tracker**
10. EPIRB, SART/AIS-SART, portable VHF (cross-linked with GMDSS)
11. Embarkation ladders, muster and embarkation stations, emergency lighting
12. General alarm, PA system
13. Muster list, training manual, maintenance instructions, signage (IMO symbols)
14. Survival craft equipment inventories (lifeboat and liferaft packs, with ticks)

### 3.3 FFA (Fire-Fighting Appliances)
Same layout: references, requirements, checks, deficiencies.

**Regulation layers:**
- SOLAS Chapter II-2
- FSS Code (technical)
- MSC.1/Circ.1432 as amended (maintenance and inspection of fire protection systems: weekly, monthly, quarterly, annual, 5- and 10-yearly)
- MSC.1/Circ.1318 (fixed CO2 systems)
- IMO Res. A.951(23) (portable extinguishers)
- USCG / US port expectations
- Tankers: fixed deck foam (FSS Ch. 14), inert gas (FSS Ch. 15), pump room protection, extra fireman's outfits

**Item list (in order):**
1. Fire control plan and fire plan box
2. Fire detection and alarm systems
3. Fire main, fire pumps, emergency fire pump, international shore connection
4. Hydrants, hoses, nozzles
5. Portable extinguishers (types, numbers per space, service intervals)
6. Semi-portable (wheeled) foam/CO2 units
7. Fixed CO2 / foam / water-mist / sprinkler systems
8. Galley fire protection (hood, duct, fat fryer)
9. Fireman's outfits, SCBA and spare cylinders, compressor and air quality
10. EEBDs
11. Fire doors, dampers, ventilation shutdowns, quick-closing valves, remote stops
12. Fire axes, fire blankets, sand boxes and other small items
13. Tanker extras: deck foam monitors, inert gas plant checks, gas detection

### 3.4 GMDSS
1. **Equipment by sea area** (A1 to A4): what your ship must carry.
2. **Testing routines** (interactive, with history):
   - Daily: DSC internal test (no transmission), battery voltage check, printer
   - Weekly: DSC test call with a coast station, reserve source test
   - Monthly: EPIRB self-test and HRU expiry check, SART self-test, survival craft VHF, battery check, Inmarsat-C / Iridium link test
   - Annual: radio survey; EPIRB annual test; **EPIRB shore-based maintenance** (max 5 years)
3. **Coast stations and frequencies**: how to find them in ALRS Vol. 1 and 5 (NP281 and NP285), DSC test-call frequencies (VHF Ch 70, MF 2187.5 kHz, HF bands), and a **personal list** you build from your own route.
4. **Distress, urgency, safety procedures**: step-by-step cards, plus **false alert cancellation** (very common for new officers).
5. **NAVTEX and SafetyNET**: station selection, message types (A to Z) and which ones you must not disable.
6. **GMDSS logbook**: what to enter and examples.
7. **Licences and documents**: Radio Station Licence, ROC/GOC, MMSI, EPIRB registration.

### 3.5 Maintenance (Planner)
The engine that drives the Dashboard.
- **Calendar** of every LSA, FFA and GMDSS routine: weekly, monthly, quarterly, annual, 5-yearly.
- Each task opens its checklist; tick it, add remarks and a photo, then **sign off**. The next due date is set automatically.
- **Expiry tracker**: pyrotechnics, HRUs, liferaft service, EPIRB battery and HRU, SCBA cylinder hydro test, extinguisher service, immersion suit pressure test, medical and first aid.
- **Defect list**: open, in progress and closed, with "report to Master / Chief Officer" status.
- **Shore service reminders**: liferaft and EPIRB servicing, annual surveys, CO2 inspection.
- Pre-filled with SOLAS/IMO intervals; **editable to match your company's PMS**.

### 3.6 Drills
1. **Drill requirements**: abandon ship and fire (monthly; within 24 h of leaving port if more than 25% of crew are new); lifeboat launch (every 3 months); free-fall (every 6 months); rescue boat (monthly); enclosed space entry (every 2 months); ISPS (every 3 months); and others (SOPEP, steering gear, MOB).
2. **Drill planner**: scenarios ready to use (engine room fire, galley fire, MOB, oil spill, enclosed space casualty, and so on).
3. **Running a drill**: brief, execute and debrief scripts, and a list of "what the Master expects from the 3/O".
4. **Drill record**: attendance, timings, equipment used, lessons learned; exportable for the logbook.
5. **Familiarisation** of new joiners (SOLAS III/19 and STCW): checklist per new crew member.

### 3.7 Paperwork
**Held for your company references** (you'll send these later). Placeholder screens so the structure is ready.

### 3.8 Bonded Stores and Beer
- Bond store inventory: cigarettes, spirits, beer, soft drinks; opening and closing balances.
- **Issue log per crew member**, with monthly totals and running balances.
- **Beer issue screen**: fast one-tap issue, per-person limits set by the company's alcohol policy, and a reminder of the BAC limit (STCW: 0.05% blood alcohol or 0.25 mg/L in breath).
- **Port customs**: bond declaration export, sealing and unsealing record, per-country hints (for example, strict ports).
- Month-end account sheet that can be exported for the Master or Purser.

### 3.9 Official Log Book
- **What gets entered, and when**: crew sign-on and sign-off, drills, LSA/FFA inspections, births and deaths, illness and injury, disciplinary matters, ballast and other statutory items (varies by flag).
- **Sample entry wording** for each type, so you are never stuck for words.
- Flag-specific notes, to be filled in once you confirm the flag.

### 3.10 ISPS and Ship Security
- SSP structure and handling (confidential: the app holds no SSP content, only the procedures and checklists for it).
- Security levels 1, 2, 3 and the actions at each.
- **Declaration of Security**: when it is needed, and a template.
- Records to keep: last 10 port calls, drills and exercises, SSAS tests, and so on.
- Drill (quarterly) and exercise (annual) planner, linked with 3.6.
- Gangway watch, visitors' log, and search checklists.
- High-risk-area checklist (BMP5 summary).

### 3.11 Port Papers and Pre-Arrival
- **Port papers builder**: keep crew, ship and stores data once, then generate the standard set:
  - IMO FAL forms 1 to 7 (general declaration, cargo, ship's stores, crew's effects, crew list, passenger list, dangerous goods)
  - Maritime Declaration of Health, last 10 ports, vaccination list, nil lists (arms, narcotics), certificates list, ship particulars, waste notification, ISPS pre-arrival information
- **Port contact list**: agent, PFSO, pilots, terminal, chandler; one-tap call or email.
- **Per-country checklists** of what the agent usually asks for.

### 3.12 E-Notifications (step-by-step guides, readable offline)
- **USA: eNOA/D** through the National Vessel Movement Center (NVMC). Deadline: 96 hours before arrival. Field-by-field help, common mistakes, when to submit an update.
- **Singapore: pre-arrival notification** through MPA's digitalPORT@SG portal.
- **Other e-notifications** to add on request (for example, EU ports via national single windows, Australian AMSA/ABF pre-arrival, Indian ports).
- A pre-filled **data sheet** so you can copy-paste each field quickly when you have internet.

### 3.13 Third Officer Survival Guide
Gathered from experienced officers' advice and common challenges:
- **First 30 days**: what to take over from the outgoing 3/O (keys, inventories, bond balances, open defects, GMDSS logs, drill records, ISPS file, PMS status).
- **Joining handover checklist**: what to ask, what to sign, what to physically verify.
- **PSC and vetting inspection prep**: top LSA, FFA and GMDSS deficiencies and how to avoid them; the questions inspectors usually ask a 3/O.
- **"What would the Master want?"** tips on reporting, communication and time management.
- **Glossary and abbreviations**: SOLAS, FSS, LSA, HRU, SART, and more.
- **My Notes**: free notes, tagged by section.

---

## 4. Open questions for you

1. **Phone**: Android, iPhone, or both? (Decides whether I also build the APK.)
2. **Ship type and flag**: tanker, bulk or container, and which flag? I'll add flag-specific official log book rules.
3. **"DigiPAN"**: which country or port is this for? I'd like to confirm the exact system name.
4. **Shoulder board**: does your company use one stripe with a diamond for 3/O (as in the draft icon), or a different style?
5. **Content to keep or cut**: anything in the outline you don't need, or anything missing?

---

## 5. Notes on content accuracy

- Regulation references and intervals above are the standard IMO/SOLAS ones. While building, I'll cross-check each requirement against the current consolidated texts, and every screen will show its source reference.
- The app is a **study and working aid**. Your ship's SMS, PMS, the manufacturer's manuals and flag-state rules take precedence. The app says so clearly and lets you edit intervals to match.
