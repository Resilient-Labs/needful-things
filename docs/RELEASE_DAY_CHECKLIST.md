Goal of this document: This is the Production Release and Go/No-Go specs documentation. This document changes whenever a new feature that is user-facing is added or modified or when the details of this document are modified.

# needful-things: Production Release Checklist & Go/No-Go Gate

Last updated: December 15, 2026 ·

## How to Use This Checklist

Run this checklist on **Production** (`[needful-things production URL]`, Railway production environment, `main` branch) for every release merged from `uat` into `main`, starting with Thursday December 17's release.

- **Prerequisite:** The full UAT regression suite must pass on UAT first. Production runs a smoke pass, not the full suite — UAT is where the full run decides verification.
- **Test Environments:** Run every smoke flow on both **Desktop** (standard viewport) and **Mobile** (Chrome DevTools `375px` width or a physical phone).
- **Test Data Isolation:** Use a dedicated production test account (e.g., `prod-test@test.com`). Confirm records write only to the production database in MongoDB Atlas. Delete any test listings/comments you create so production stays clean for demo data and real users.
- **Failures:** Any `[ ]` item that fails must be logged in **GitHub Issues** using the bug template below before marking a run complete. A failed smoke item after merge is a rollback decision — see the rollback plan.

---

## How to record production release runs:

**Test Date**
**Tester**
**Environment:** Production
**Current Stage:** Alpha
**Production deployment date & time:**
**Commits and changes that were tested:**
**Browser and device:**
**Testing Result:** Pass/Fail; record issue number if Fail

## 1. Pre-Merge Gates

- [ ] **Go decision:** Release confirmed with Cam, Desiree, Jorge and Kevin.
- [ ] **UAT sign-off:** UAT signed off on the exact code being released — full UAT checklist passed on desktop and mobile.
- [ ] **Railway GitHub access:** Railway GitHub app approved on Resilient-Labs for needful-things, and the production service's branch reads `main` (not `dev`) with auto-deploy on.
- [ ] **Production variables:** Present by name in the Railway production environment: `DB_STRING`, `SESSION_SECRET`, and the production Cloudinary names (`CLOUD_NAME`, `API_KEY`, `API_SECRET`). No `PORT` set manually — Railway injects it.
- [ ] **Rollback target identified:** Previous working production deployment located in Railway (production environment → service → Deployments), and its three-dot menu still offers **Rollback** or **Redeploy**. Know it before you need it.
- [ ] **Team notified:** Release start posted in [channel].

## 2. Release & Deploy Verification

- [ ] **Merge:** `uat` → `main` PR opened, two approvals received, merged.
- [ ] **Deploy completes:** Railway production deployment starts automatically and finishes without errors.
- [ ] **Logs clean:** Railway logs show `Server is running, you better catch it!` and a `MongoDB Connected` line, with no crash-loop or missing-variable errors.
- [ ] **Health check:** `/health` returns `{"status":"ok"}` on production. After the first merge that brings the route to `main`, set the production service's healthcheck path to `/health`.

## 3. Authentication & Session Persistence (Smoke)

- [ ] **Sign up (valid):** Register the production test account → Account is created, user redirects to the feed/dashboard, and a new user document appears in the production database.
- [ ] **Log in & refresh persistence:** Log in with valid credentials and perform a hard refresh (`Cmd+Shift+R` / `Ctrl+Shift+R`) → User remains logged in and feed loads normally.
- [ ] **Log out:** Click **Log Out** → Session terminates, user redirects to landing/login page, and visiting a protected route (e.g., `/feed` or `/profile`) redirects back to login.

## 4. Listings & Image Uploads (Smoke)

- [ ] **Create listing with image:** Submit a test listing with title, description, category, and a `.jpg` or `.png` image → Listing appears in the feed and the image loads cleanly from Cloudinary (no broken image icons).
- [ ] **View single listing detail:** Click the test listing card from the feed → Detail page renders full description, image, owner details, claim status, and comments section.
- [ ] **Clean up test listing:** Delete the test listing → Listing is removed from the feed and database; production is left clean.

## 5. Comments & Claiming (Smoke)

- [ ] **Post a comment:** Submit a non-empty comment on an existing listing → Comment appears immediately with the author's name/timestamp and persists after page refresh. Delete it after verifying, if supported.
- [ ] **Claim flow:** Logged in as a **non-owner**, claim an available test listing → Button updates to **Claimed** and status updates on the feed/detail view. Owner cannot claim their own listing; an already-claimed listing cannot be re-claimed.

## 6. Filtering & Mobile Responsiveness (Smoke)

- [ ] **Filter by category / status:** Select a category or availability filter on the feed → Only matching listings are displayed. Clear the filter → Full list returns cleanly with no console errors.
- [ ] **Mobile layout check (`375px`):** Visit Landing, Login/Signup, Feed, Create Listing, and Listing Detail pages at `375px` width → Zero horizontal scrolling; navigation opens/closes cleanly and primary buttons (**Log In**, **Create Listing**, **Claim**, **Comment**) are easily tappable.

## 7. Demo Data & Post-Release

- [ ] **Demo data in place:** Jorge's demo data is present and visible in production.
- [ ] **Release posted:** [channel] post includes what shipped, the production URL, and `/health` confirmation.
- [ ] **Watch logs:** Railway production logs monitored for the first 30–60 minutes after release; no recurring errors.
- [ ] **Tag the release:** `git tag v[version]` on `main`, tag pushed.

---

## Bug Reporting & GitHub Issues Triage

All failed checklist items must be logged in **Resilient-Labs/needful-things → Issues**.

### Required Labels

- `bug` — Broken behavior or failed production checklist step
- `blocker` — Prevents release or breaks core flows (auth, DB write, image upload, `500` server crash)
- `front-end` — EJS templates, CSS/mobile layout, client-side JavaScript
- `back-end` — Express routes, controllers, Mongoose models, auth/Cloudinary config

### Bug Report Format (Copy into New Issue)

```markdown
**Environment:** Production (`needful-things` production) | **Browser / Device:** e.g., Chrome Desktop / Safari iOS (375px)
**Page / Route:** e.g., `/listings/675a...`
**Steps to Reproduce:**

1.
2. **Expected Result:**
   **Actual Result:**
   **Screenshot / Railway Log Snippet:**
```

### Go/No-Go Rule(s)

- **Go:** UAT full run passed on desktop and mobile; all pre-merge gates checked; rollback target identified before merging; production smoke tests pass after merge.
- **No-Go:** Any open `blocker` issue; UAT not signed off on the exact code; production branch not reading `main` or auto-deploy off; production variables missing or misnamed; no known rollback target.
- **Rollback:** If production smoke tests fail after merge and the fix is not immediate, roll back first and diagnose after, per the rollback plan.

### Where these are recorded:

    * Test run results and their formatting should be created as a comment on merges to `main`
    * GitHub Issues: This is the official record, will include the steps to reproduce the error, expected result vs. actual result, environment/device used for testing; potential screenshot; labeled with bug and/or blocker if preventing release or if it is breaking a flow
        * PM will be notified
