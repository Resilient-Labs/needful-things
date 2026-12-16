# needful-things: Creating and Managing Tickets

Goal of this document: how every task and bug is tracked as a GitHub issue (ticket) on the needful-things project board, who creates tickets, and who can move them.

Last updated: December 15, 2026

---

## Required fields

Every ticket must have all of these before work starts.

| Field | Where | What to put |
|---|---|---|
| **Title** | Title box | Team tag, then what and where (see Title Convention) |
| **Label** | Right sidebar → Labels | One team label: `frontend`, `backend` or `devops`. Add `bug` or `blocker` if it applies |
| **Assignees** | Right sidebar → Assignees | **Always the PM**, plus everyone working on the task |
| **Start Date** | Project fields (right sidebar → Projects → needful-things) | The day work begins |
| **Target Date** | Project fields | The day it should be done |
| **Status** | Project fields | Starts as **Todo** |

---

## Title Convention

`[Team] What needs to happen, and where`

| Team | Example |
|---|---|
| `[FE]` Front end | `[FE] Build listing card on /listings` |
| `[BE]` Back end | `[BE] Add claim route for listings` |
| `[DevOps]` DevOps | `[DevOps] Set up UAT environment on Railway` |

- Say what and where: "Fix login redirect to /listings", not "Bug" or "Help"
- The tag must match the team label

---

## Labels

| Label | Use for |
|---|---|
| `frontend` | Views (EJS), CSS, browser JavaScript |
| `backend` | Routes, controllers, models, auth, Cloudinary |
| `devops` | Deploys, Railway, environment variables, CI, repo settings |
| `bug` | Something that is broken |
| `blocker` | Stops release or breaks a main flow (sign up, log in, create listing, image upload) |

---

## Status and who can move it

| Status | Means | Who moves it here |
|---|---|---|
| **Todo** | Created and assigned, not started | PM |
| **In Progress** | Someone is working on it | IC (the assignee) |
| **In Review** | PR is open and ready for review | IC (the assignee) |
| **Done** | PM has reviewed and accepted it | **PM only** |

- **ICs can move a ticket up to In Review, never to Done.**
- **The PM gives the final review.** A ticket is only Done after the PM signs off.

---

## Roles

**PMs**
- Create tickets and assign them
- Set Start Date and Target Date
- Give the final review and move tickets to **Done**

**ICs (individual contributors)**
- Move their own tickets from **Todo → In Progress → In Review**
- Create **sub-issues** to break a ticket into smaller steps
- Never move a ticket to **Done**

---

## Working a ticket (ICs)

1. **Start:** move the ticket to **In Progress**
2. **Branch:** name it after the ticket, with the issue number:
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b feature/fe-42-listing-card
   ```
   Use `feature/fe-`, `feature/be-` or `fix/`.
3. **Open a PR into `dev`** and write this in the description, so GitHub links them:
   ```
   Closes #42
   ```
4. **Move the ticket to In Review** when the PR is open
5. **PM reviews.** When the PR is merged and the PM is satisfied, the PM moves the ticket to **Done**

---

## Sub-issues

For a ticket with several steps (e.g. model, route, then view):

1. Open the ticket
2. Under the description, click **Create sub-issue** (or **Add sub-issue** to link an existing one)
3. Give each sub-issue its own title, label, assignee (including the PM) and dates, following this guide

The parent ticket is In Review only when all its sub-issues are.

---

## Example ticket

> **Title:** [BE] Add claim route for listings
> **Labels:** backend
> **Assignees:** PM, Jorge
> **Start Date:** 2026-12-15 · **Target Date:** 2026-12-16
> **Status:** Todo
>
> **Description:**
> POST /listings/:id/claim marks the listing as claimed by the logged-in user and redirects back to the listing page. Owners cannot claim their own listing.

---

## Reminders

- Never paste passwords, connection strings or `.env` values into a ticket or comment
- Feature freeze is Wednesday Dec 16 at 6pm. After that, only `bug` tickets are worked
