 This is the Infrastructure and Release Runbook for Needful Things. 
 DevOps Project Manager: Cameron

# needful-things: deploy steps

Last updated: 12.15.26 

## Environments
   **Needed for UAT Environments** Live Railway link(s)
| Environment | Branch | Railway service | URL | Database |
|---|---|---|---|---|
| Dev | `dev` | Pending | **Pending** |MongoDB |
| UAT | `uat` | Pending | **Pending** | MongoDB|




Each site deploys automatically when code is merged into its branch.

## Setting up a service on Railway

Pending completed transition to Railway from Render

## Environment variables

Names only. Values are in .env. **Never** put values in this doc or the repo.

| Key | Dev | UAT | Production | Who has the value |
|---|---|---|---|---|
| `DB_STRING` | ends in `/needful-things`| ends in `/needful-things-uat` | ends in `/needful-things-prod` | Jorge |
| `CLOUD_NAME` | `CLOUD_NAME_DEV` | `CLOUD_NAME_UAT` | `CLOUD_NAME_PROD` | Jorge |
| `API_KEY` | `API_KEY_DEV` | `API_KE_UAT` | `API_KEY_PROD` | Jorge |
| `API_SECRET` | `API_SECRET_DEV` | `API_SECRET_UAT`|  `API_SECRET_PROD`| Jorge |
| `SESSION_SECRET` | `SESSION_SECRET_DEV` | `SESSION_SECRET_UAT`| `SESSION_SECRET_PROD` | Jorge or generate your own session secret using this command: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"| 

Note: Render set PORT previously. However, after transitioning to Railway, check whether PORT must be provided to Railway service. 

## How a deploy happens

Deploys happen when the code is merged into another branch. For example: dev branch merging into the uat branch. Only Cameron and Thay can merge into the uat and main branches. 

dev -> uat; uat tests build, for issues, bugs, and stability. If none are found, then uat is merged into main where it hits the prod Railway website for users. 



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

- Dev and production: Thay, Desiree
- UAT: Desiree, Kevin
- Database and Cloudinary: Jorge
- Merges and approvals: Cameron
