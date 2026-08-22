# Capstone — AI-Powered Test Automation Framework

A complete, self-contained reference framework for the Session 7 capstone. It brings the
whole course together in one small project: **UI + API + data-driven + resilient/self-healing
+ a gated CI pipeline**, built with AI as the copilot. Use it as your worked reference and your
live demo.

---

## Setup — do this FIRST (one time, two commands)

Open **this** folder (`Capstone_Project`) in VS Code — **File → Open Folder…** — then open a
terminal here and run:

```bash
npm install
```
```bash
npx playwright install chromium
```

**Prerequisite:** Node.js 20+ (`node -v`). You need internet — the tests hit public demo
sites (SauceDemo, Restful-Booker). **No cloud account is needed to run the scripts locally.**

Confirm you're in the right folder: `ls package.json playwright.config.ts` should list both.

---

## Run the scripts

```bash
npm test            # the whole suite (excludes the @lab teaching test)  ← the main one
npm run test:smoke  # just the @smoke gate subset (fast: 1 UI + 1 API)
npm run test:ui     # UI tests (Page Object Model)
npm run test:api    # API tests (no browser)
npm run test:data   # the data-driven login tests
npm run lab:heal    # the deliberately-broken test to heal (fails on purpose)
npm run headed      # run with the browser visible
npm run report      # open the HTML report after a run
```

Expected on a clean run: **`npm test` → all green.** (`lab:heal` is meant to be red — that's
the self-healing exercise.)

---

## What's in here, and which capstone box it ticks

```
Capstone_Project/
├── package.json  ·  playwright.config.ts  ·  tsconfig.json
├── pages/                         ← Page Object Model
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── lib/
│   └── BookingClient.ts           ← API client (tests read like sentences)
├── test-data/
│   └── logins.json                ← rows for the data-driven tests
├── tests/
│   ├── ui.spec.ts                 ← [1] UI tests via POM        (1 tagged @smoke)
│   ├── api.spec.ts                ← [2] API tests, no browser   (1 tagged @smoke)
│   ├── data-driven.spec.ts        ← [3] one logic, many rows
│   └── resilient.spec.ts          ← [4] resilient locators + a self-heal test (@lab)
├── .github/workflows/
│   ├── ci.yml                     ← [5] full suite on every push/PR
│   └── pr-gate.yml                ← [5] @smoke gate on PRs (make it a required check)
└── PROMPTS.md                     ← [6] the AI prompts actually used
```

| # | Capstone requirement | Where |
|---|----------------------|-------|
| 1 | UI tests with the Page Object Model | `pages/` + `tests/ui.spec.ts` |
| 2 | API tests with the `request` fixture (no browser) | `lib/BookingClient.ts` + `tests/api.spec.ts` |
| 3 | Data-driven — one logic, many rows | `test-data/logins.json` + `tests/data-driven.spec.ts` |
| 4 | Resilient locators + one self-healed test | `tests/resilient.spec.ts` |
| 5 | CI pipeline with a `@smoke` gate + branch protection | `.github/workflows/` |
| 6 | AI used well (a prompts log; one output you rejected) | `PROMPTS.md` |

---

## Today's session — clear step-by-step

**Step 1 — Set up and prove it runs (everyone).**
Open this folder, run the two setup commands above, then `npm test`. Everyone should see green
before anyone touches CI. *(A red `lab:heal` is fine — that one fails on purpose.)*

**Step 2 — Read the framework (10 min tour).**
Open `pages/LoginPage.ts` (locators live here, tests don't), then `tests/ui.spec.ts` (reads
like a user story). Then `tests/api.spec.ts` (no browser — the `request` fixture). Then
`tests/data-driven.spec.ts` (three logins from one JSON file → three named tests).

**Step 3 — Heal the broken test.**
```bash
npm run lab:heal      # watch it fail
```
Feed Copilot the error + the intent + the current DOM (prompt #4 in `PROMPTS.md`). Apply the
resilient fix, re-run, and **judge** that it still tests the right thing.

**Step 4 — Put it in the cloud (needs a free GitHub account, nothing else).**
Create your own GitHub repo, then:
```bash
git init
git add .
git commit -m "capstone framework"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
Open the repo's **Actions** tab — `ci.yml` runs the whole suite on a fresh cloud machine.
A first red run is normal: read the **first** error, ask Copilot (prompt #5), fix, push again.

**Step 5 — Add the gate.**
Open a pull request → `pr-gate.yml` runs the `@smoke` subset. Then **Settings → Branches →
branch protection** for `main` → require the **PR gate — smoke** check. Now a red gate blocks
the merge. Break a `@smoke` assertion on a branch to prove it, then fix it.

**Step 6 — Demo (10 min).**
2 min tour → 5 min live (`npm test` green, the green Actions run, the report, the gate blocking
a bad PR) → 3 min AI story (one prompt that saved time, one output you **rejected** and why).

---

## The rules this code follows (say them in your demo)
- **Resilient locators** — role / text / id, never positional XPath.
- **No hard sleeps** — Playwright auto-waits; wait for a condition, not a number.
- **Pages expose, tests assert** — no `expect()` inside a page object.
- **Assert outcomes** — badge counts, exact URLs, error text; not just "a click happened".
- **AI is a suspect** — run it, read it, correct it. A green suite testing the wrong thing is
  worse than a smaller suite testing the right things.
