# Needful Things - Deployment Runbook 

**Owners [DevOps]:** Cameron (PM), Desiree, Jorge, Kevin, Thay 
**Last Updated:** 12/14/26

## Environments: Development (dev), User Acceptance Testing (uat), Production (prod)

|Stage| Railway URL | Deploys from [branch] | Who can deploy | Database | Cloud |
|---|---|---|---|---|---|
|Dev | Pending | dev | Cameron, Thay | /needful-things-dev | CLOUD_NAME_DEV |
|UAT | Pending | uat | Cameron, Thay | /needful-things-uat | CLOUD_NAME_UAT |
|Prod/main | Pending | main | Cameron, Thay| /needful-things-prod| CLOUD_NAME_PROD |

### Stage Rules: 
* There are three separate environments that are created (dev, uat, prod). They all should have their own URL, database, and secrets. 
* Dev -> UAT -> Prod
* UAT should be seeded with realistic fake data (never a copy of the prod data)
* The build that passes UAT is the one that hits prod. 
* UAT is for signing off your dev deployment; do not use UAT for experimentation. If your branch has not passed review on dev and the CI, do not send to UAT. 
* If UAT find bugs/issues during testing, they will be recoreded and relayed to DevOps PM, who will contact respective team PMs

## Architecture: 
* Frontend: HTML, CSS, EJS, JavaScript - hosted on Railway; 
* Backend: Node.js, Express.js, Cloudinary, middlewares, Railway, MongoDB
* Database: MongoDB
* CI/CD: Set up by Thay


## How to Deploy
### Dev
1.  Merges into uat branch for testing
2.  Deploy on Railway 

### UAT 
1. Confirm that the change is merged and working on dev branch; sign off on this 
2.Notify DevOps PM that merge request was sent to UAT 
3. Smoke test on homepage loads, logins, logouts, mobile functionality, desktop functionality; list is not all-inclusive

### Prod 
1. UAT signoff recorded by [Cameron]
2. Add release version tag and update the changelog 
3. Backup the database
4. Review migrations 
5. Notify team in [channel] what is shipping and if there is any expected downtime 
6. Identify rollback version 
7. Confirm that deploy is live 

* Hosting site switched from Render to Railway; steps will be updated when switch is complete 
* Railway 
* Watch the pipeline until it is completed 
* Run any smoke tests needed
* Watch logs and error tracking [~10 mins]
* Confirm ultimate completion in [channel] with the version number that is live

##  Post Deploy Smoke tests: 
1. Homepage loads with no console errors
2. Login / sign-up works
3. [Core user flow #1] completes end to end
4. [Core user flow #2] completes end to end
5. Back-end health endpoint returns OK: [URL]
6. No new errors in [error tracker] since the deploy
7. Any and all other tests needed; this list is not all inclusive

## Rolling Back
Decision rests on PMs; provide them with adequate and all requested information. Suggestion: If not working within 15 mins, rollback to previous version and then debug, to maintain stability of production site and ensure positive user exp. 



### App Rollback
1. [Redeploy the previous tag v[ ] — exact steps / button]
2. Confirm the previous version is live: [how to verify — version endpoint / footer / pipeline]
3. Smoke test
4. Announce in [channel]: rolled back to v[ ] , reason, next steps.

### Database Rollback 
General database rollback: Pending (Jorge)
Migrations are not automatically rolled back. If a migration caused the problem:
1. Stop and get [Jorge)] involved before touching the prod data. Do not modify this data w/o informing DevOps PM at minimum. 
2. Restore path: Pending

## Backups 
* Schedule: Pending
* Where they live: Pending
* How to restore: pending
* Last restore: (must be tested) pending

## Configs and secrets
* Where do secrets live? In .env (must be gitignored); new secret manager pending
* Required variables : DB_STRING (Jorge), CLOUD_NAME (Jorge), API_KEY (Jorge), API_SECRET (Jorge), SESSION_SECRET (Jorge; value must be generated in dev's terminal)
* Who has prod access: Cameron, Thay; everyone else must request changes through DevOps team
* Secret Leakage: Notify your PM *immediately*  and rotate the key. Update secrets manager and then redeploy. Do not simply delete from repo; it has already been stored in git history or exposed via other means (docs, Slack, Remo/virtual events, etc)

| Key | Dev | UAT | Production | Who has the value |
|---|---|---|---|---|
| `DB_STRING` | ends in `/needful-things`| ends in `/needful-things-uat` | ends in `/needful-things-prod` | Jorge |
| `CLOUD_NAME` | `CLOUD_NAME_DEV` | `CLOUD_NAME_UAT` | `CLOUD_NAME_PROD` | Jorge |
| `API_KEY` | `API_KEY_DEV` | `API_KE_UAT` | `API_KEY_PROD` | Jorge |
| `API_SECRET` | `API_SECRET_DEV` | `API_SECRET_UAT`|  `API_SECRET_PROD`| Jorge |
| `SESSION_SECRET` | `SESSION_SECRET_DEV` | `SESSION_SECRET_UAT`| `SESSION_SECRET_PROD` | Jorge or generate your own session secret using this command: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"| 


## Monitoring and alerts 
* Logs: 
* Error Tracking: 
* Uptime / Health: 
* Alerts are sent to [channel] and [person] is notified


## Incident Response (TBD)
* Acknowledgement
* Assess 
* Mitigate
* Communicate
* After 
* Escalation

## Release Log

|Date| Version | What shipped | Deployed By | Notes 
| --- | --- | --- | --- | --- | 




