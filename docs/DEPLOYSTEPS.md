**This is an Internal document. Do not release to the public**

**Goal of this Internal Document:** This is the Infrastructure and Release Runbook. This is an internal document. This document is owned by Desiree and Thay (along with Cameron who will be reviewing the repo workflow). It will change whenever server configs, Render and/or .env keys change, etc. Ultimately, merges into UAT branch.

# needful-things: deploy steps

Last updated: 12.13.26 · Owner: Desiree (UAT), Thay (dev and production)

## Environments
   **Needed for UAT Environments** Three live onrender.com links (these are each different services). 
| Environment | Branch | Render service | URL | Database |
|---|---|---|---|---|
| Dev | `dev` | needful-things-dev | [URL] | needful-things-dev |
| UAT | `uat` | needful-things-uat | [URL] | needful-things-uat |
| Production | `main` | needful-things-prod | [URL] | needful-things-prod |



Each site deploys automatically when code is merged into its branch.

## Setting up a service 

1. Render: **New → Web Service**
2. Connect **Resilient-Labs/needful-things**
3. Settings:
   - Name: see table above
   - Branch: see table above
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Instance type: Web Service ; $7/mo 0.5CPU, 512MB RAM
4. Add environment variables (below); do **not** add values/keys.
5. **Create Web Service**, then watch the logs for "Server is running"
6. **Settings → Auto-Deploy:** On

## Environment variables

Names only. Values are in .env. **Never** put values in this doc or the repo.

| Key | Dev | UAT | Production | Who has the value |
|---|---|---|---|---|
| `DB_STRING` | ends in `/needful-things`| ends in `/needful-things-uat`  Jorge, Cameron, Thay | no prod string
| `CLOUD_NAME` | ✓ | ✓ | ✓ | Jorge |
| `API_KEY` | ✓ | ✓ | ✓ | Jorge |
| `API_SECRET` | ✓ | ✓ | ✓ | Jorge |


Don't set `PORT`. Render provides it. PORT is used to run NeedfulThings locally on your own machine.

## How a deploy happens

1. A PR is merged into the branch (dev) after acceptance by PM and/or Kat. 
2. Render starts a new deploy automatically
3. Check the deploy (below)
4. Post in the team channel: "[Environment] deployed: [what changed]". **<- This step is subject to change**

## Checking a deploy

- [ ] Render logs show "Server is running" with no errors
- [ ] The site loads
- [ ] Sign up and log in work
- [ ] Creating a post with an image works
- [ ] Test data lands in the right database in Atlas (**Browse Collections**)

## If a deploy fails (examples)

| Symptom | Check |
|---|---|
| Build fails | Logs for `npm install` errors; did someone add a package without updating `package-lock.json`? |
| `MongoParseError` or database errors | `DB_STRING` for that service |
| Image upload fails | Cloudinary env vars for that service |
| Site loads slowly the first time | Check plan service is running on; cold start or $7 plan? Other plan?
| Works on dev, broken on UAT or production | Compare that service's env vars with dev's |

For production problems, follow Thay's rollback plan: [link]. **<- To be provided**

## Contacts

- Dev and production: Thay
- UAT: Desiree
- Database and Cloudinary: Jorge
- Merges and approvals: Cameron
