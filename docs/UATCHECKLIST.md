Goal of this document: This is the Quality Assurance and Go/No-Go specs documentation. This is owned by Desiree. This document changes whenever a new feature that is user-facing is added or modified. 

# needful-things: UAT Test Checklist & Release Gate

Last updated: December 13, 2026 · Owners: Desiree (UAT Lead)

## How to Use This Checklist

Run this regression suite on **UAT** (`[needful-things-uat URL]`) after every merge from `dev` into `uat`, and again during Thursday's final release verification.

* **Test Environments:** Run every flow on both **Desktop** (standard viewport) and **Mobile** (Chrome DevTools `375px` width or a physical phone).
* **Test Data Isolation:** Use dedicated UAT test accounts (e.g., `uat-user1@test.com`, `uat-user2@test.com`). Confirm records write only to `needful-things-uat` in MongoDB Atlas. 
* **Failures:** Any `[ ]` item that fails must be logged in **GitHub Issues** using the bug template below before marking a run complete.

---

## How to record UAT runs: 
**Test Date**
**Tester** 
**Environment:** UAT
**Current Stage:** Alpha
**UAT deployment date & time:**
**Commits and changes that were tested:**
**Browser and device:**
**Testing Result:** Pass/Fail; record issue number if Fail 

## 1. Authentication & Session Persistence

- [ ] **Sign up (valid):** Submit the registration form with a new email and valid password → Account is created, user redirects to the feed/dashboard, and a new user document appears in `needful-things-uat`.
- [ ] **Sign up (validation):** Submit empty fields or an already-registered email → User-friendly validation error displays on the page; server does not crash (`500` error).
- [ ] **Log out:** Click **Log Out** → Session terminates, user redirects to landing/login page, and visiting a protected route (e.g., `/feed` or `/profile`) redirects back to login.
- [ ] **Log in & refresh persistence:** Log in with valid credentials and perform a hard refresh (`Cmd+Shift+R` / `Ctrl+Shift+R`) → User remains logged in and feed loads normally.

## 2. Listings & Image Uploads

- [ ] **Create listing with image:** Submit a new listing with title, description, category, and a `.jpg` or `.png` image → Listing appears in the feed and the image loads cleanly from Cloudinary (no broken image icons).
- [ ] **Create listing (validation):** Submit a listing with missing required fields → Error message displays; no incomplete document is saved to MongoDB.
- [ ] **View single listing detail:** Click on a listing card from the feed → Detail page renders full description, image, owner details, claim status, and comments section.
- [ ] **Delete own listing (if supported):** Click **Delete** on a listing owned by the logged-in user → Listing is removed from the feed and database; delete controls are hidden/blocked for non-owners.

## 3. Comments

- [ ] **Post a comment:** Submit a non-empty comment on an existing listing → Comment appears immediately under the listing with the author's name/timestamp and persists after page refresh.
- [ ] **Empty comment guard:** Attempt to submit a blank comment → Submission is blocked or displays a validation message without creating an empty comment record.
- [ ] **Delete own comment (if supported):** Click **Delete** on your own comment → Comment disappears and is removed from MongoDB; non-owners cannot delete other users' comments.

## 4. Claiming a Listing **<- Verify this is in scope** 

- [ ] **Claim an available listing:** Logged in as a **non-owner**, click **Claim** on an unclaimed listing → Button updates to **Claimed**, status updates on the feed/detail view, and the listing owner sees that their item has been claimed.
- [ ] **Prevent self-claim:** View your own listing while logged in as the owner → **Claim** button is hidden or disabled; owner cannot claim their own listing.
- [ ] **Prevent double-claim:** View an already-claimed listing as a third user → Listing shows as **Claimed** and cannot be overwritten or re-claimed.

## 5. Filtering & Search

- [ ] **Filter by category / status:** Select a category or availability filter on the feed → Only matching listings are displayed.
- [ ] **Reset filters:** Clear active filters or select "All" → Full list of listings returns cleanly without requiring a manual server restart or throwing console errors.

## 6. Mobile Responsiveness (`375px` Viewport)

- [ ] **Layout & overflow check:** Visit Landing, Login/Signup, Feed, Create Listing, and Listing Detail pages at `375px` width → Zero horizontal scrolling; text and images stay within screen boundaries.
- [ ] **Navigation & touch targets:** Open the mobile navigation menu and interact with primary buttons (**Log In**, **Create Listing**, **Claim**, **Comment**) → Menus open/close cleanly and buttons are easily tappable without overlapping text.

---

## Bug Reporting & GitHub Issues Triage

All failed checklist items must be logged in **Resilient-Labs/needful-things → Issues**.

### Required Labels
* `bug` — Broken behavior or failed UAT checklist step
* `blocker` — Prevents release or breaks core flows (auth, DB write, image upload, `500` server crash)
* `front-end` — EJS templates, CSS/mobile layout, client-side JavaScript
* `back-end` — Express routes, controllers, Mongoose models, auth/Cloudinary config

### Bug Report Format (Copy into New Issue)
```markdown
**Environment:** UAT (`needful-things-uat`) | **Browser / Device:** e.g., Chrome Desktop / Safari iOS (375px)
**Page / Route:** e.g., `/listings/675a...`
**Steps to Reproduce:**
1. 
2. 
**Expected Result:** 
**Actual Result:** 
**Screenshot / Render Log Snippet:**

### Go/No-Go Rule(s)
* Go: if all of required tests run; successful on desktop; successful on mobile; must work after merge; full run decides verifation; 'smoke tests' required done as well during routine merges

### Where these are recorded: 
    * Test run results and their formatting should be created as a comment on merges to UAT 
    * GitHub Issues: This is the official record, will include the steps to reproduce the error, expected result vs. actual result, environment/device used for testing; potential screenshot; labeled with bug and/or blocker if preventing release or if it is breaking a flow
        * PM will be notified

