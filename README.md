# Seed Data (B6)

Branch: `feature/be-seedData`
Owners: Ismail (backend) and Jorge (DevOps)

## What this does

Fills the dev database with sample data so the team can test the app without an empty database.

- 2 test users
- 10 sample listings, electrical and electronics needs only
- Listing images hosted in the team Cloudinary under `seed/`

## Files touched

- `scripts/seed.js` - added. Deletes **all** users and posts in the target database, then inserts the 2 test users and 10 sample listings.
- `scripts/uploadSeedImages.js` - added. One-time script that uploaded the 10 seed images to Cloudinary. Only needs to run again if the images get deleted.
- `package.json` - edited. Added two scripts, `seed` and `seed:images`.
- `config/.env.example` - added. Template for the environment variables the app and scripts need.
- `DemoDataREADME.md` - added. This file.

No models, routes, controllers, or views were changed.

## How to run

From the project root:

```bash
npm run seed
```

You can run it as many times as you want on **dev**. Each run wipes all users and posts (including any accounts you created yourself) and inserts fresh sample data.

## Test logins

Both use the password `password123`.

- testuser1@example.com
- testuser2@example.com

## Notes

- Test emails only, no real personal data.
- Listings are split 5 and 5 between the two test users, with spread-out dates, varied likes, and overlapping keywords, so search, filters, and sorting can be tested.
- Passwords are hashed through the User model pre-save hook.
- Sample comments will be added once the Comment schema lands.
- Needs `DB_STRING` in `config/.env` (see `config/.env.example`). The image upload script also needs `CLOUD_NAME`, `API_KEY`, and `API_SECRET`.

## Known follow-ups

- **Don't delete seed posts through the app yet.** The delete-post controller removes the post's Cloudinary image, which would break that seed image for everyone. Fix: skip `cloudinary.uploader.destroy` for ids starting with `seed/`.
- The Listing model has `require: true` on `image` and `cloudinaryId`. It should be `required: true`.
