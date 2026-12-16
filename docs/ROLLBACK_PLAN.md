Goal of this document: This is the Production Rollback and Recovery specs documentation. This document changes whenever a new feature that is user-facing is added or modified or when the details of this document are modified.

# needful-things: Production Rollback Plan & Recovery Gate

Last updated: December 15, 2026 ·

## How to Use This Plan

Short version: **roll back first, diagnose after.** If production (`[needful-things production URL]`, Railway production environment, `main` branch) is broken after a release, restore the previous working version before debugging anything. Users get a working site; the team gets time to think.

- **When to use:** Immediately after a `uat` → `main` release if any trigger in Section 1 is true. Don't investigate first.
- **Who can run it:** Anyone on the DevOps group with Railway access. Don't wait for permission while production is down — post in [channel] as you start.
- **Failures:** The incident must be logged in **GitHub Issues** using the bug template below, labeled `blocker`, before the incident is marked closed.

---

## How to record rollback runs:

**Incident Date**
**Operator**
**Environment:** Production
**Current Stage:** Alpha
**Release deployment date & time:**
**Rolled back to deployment (date & time / commit):**
**Symptom that triggered the rollback:**
**Recovery Result:** Recovered / Not recovered; record issue number

## 1. When to Roll Back

Any one of these after a release means roll back now:

- [ ] **Health check failing:** `/health` does not return `{"status":"ok"}` on production.
- [ ] **Server not starting:** Railway logs show the server crashing, crash-looping, or failing to start.
- [ ] **Core flow broken:** Sign-up, login, or image upload is broken on production.
- [ ] **Site down for users:** Production is down or erroring for real users.

## 2. First 5 Minutes — Roll Back in Railway

- [ ] **Open the deployment list:** Railway → the project → **production** environment → the production service → **Deployments** tab.
- [ ] **Identify the target:** Find the last deployment that was working (the one before this release — the rollback target identified in the release checklist).
- [ ] **Roll back:** Click the **three dots** at the end of that deployment → **Rollback** → confirm. If **Rollback** isn't offered (the old deployment is past Railway's image-retention window for the plan), use **Redeploy** on that same deployment instead — it rebuilds that deployment's original code and configuration.
- [ ] **Check variables after rollback:** A Railway rollback also restores that deployment's custom variables. Open the production service's **Variables** tab and confirm it still holds the current production names and values. If the rollback brought back older variable values, restore the current ones and let it redeploy before calling production fixed.

This is the fastest fix and needs no code change. Most bad releases end here.

## 3. Verify Production Recovered

- [ ] **Logs clean:** Railway logs show `Server is running, you better catch it!` and a `MongoDB Connected` line, with no crash-loop.
- [ ] **Health check green:** `https://[production-url]/health` returns `{"status":"ok"}`.
- [ ] **Core flows working:** Homepage loads; login works; sign-up and image upload verified with the production test account.
- [ ] **Recovery posted:** [channel] post confirms what broke, that we rolled back, and that production is verified working again.

## 4. If Rollback Doesn't Fix It — Revert the Merge

Use this when the previous deployment also fails, or the bad code has to come out of `main` itself.

- [ ] **Branch off `main`:** `git checkout -b revert/[release-name]`
- [ ] **Revert the merge commit:** `git revert -m 1 [merge-commit-sha]` (the `-m 1` tells git which side of the merge was `main`).
- [ ] **PR into `main`:** Push the branch and open a PR. It still needs two approvals — grab [lead] and one other reviewer, mark it urgent.
- [ ] **Merge and verify:** Railway deploys the reverted code (auto-deploy on `main` must be on). Verify logs and `/health` the same way as Section 3.

**Database caution:** If the release changed the database (new fields, migrations, demo data), rolling back code may not undo data changes. Check with whoever made the change before assuming the revert is enough, and never delete production data as part of a rollback without the PM and [lead] agreeing.

## 5. Communication

- [ ] **Post when you start:** In [channel], as soon as you begin rolling back — don't wait until it's fixed. Template:

  > Production issue after today's release: [one-line symptom].
  > Rolling back to the previous version now. Will confirm here when
  > `/health` is green.

- [ ] **Tell [lead] and the PM directly,** not just in the channel.
- [ ] **Post again when production is verified working** (Section 3 complete).

## 6. After Production Is Stable

- [ ] **Reproduce on dev:** Recreate the problem on the dev environment, where it's safe to break things.
- [ ] **Fix through the normal path:** Fix on a feature branch → PR into `dev` → `dev` → `uat` → UAT sign-off → `uat` → `main`. No shortcuts because it's a fix.
- [ ] **Write it down:** Three lines in the runbook — what broke, why, and what check would have caught it. That last line is how the checklist gets better.

---

## Bug Reporting & GitHub Issues Triage

Every rollback incident must be logged in **Resilient-Labs/needful-things → Issues**.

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

### Rollback Decision Rule(s)

- **Roll back now:** Any Section 1 trigger is true after a release. Restore the previous working version first; diagnose after.
- **Fix forward only if:** Production is up, `/health` is green, core flows work, and the issue is cosmetic — and [lead] and the PM agree in [channel].
- **Re-release:** Only through the normal path (`dev` → `uat` → sign-off → `main`) with the full UAT run passing again on desktop and mobile.

### Where these are recorded:

    * Rollback run results and their formatting should be created as a comment on the merge to `main` that was rolled back
    * GitHub Issues: This is the official record, will include the steps to reproduce the error, expected result vs. actual result, environment/device used for testing; potential screenshot; labeled with bug and blocker, since a rollback means a core flow broke
        * PM will be notified
