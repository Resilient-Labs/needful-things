[README.md](https://github.com/user-attachments/files/36288994/README-simple.md)
# Seed Data (B6)

Branch: `feature/be-seedData`
Owner: Ish (backend)

## What this does

Fills the database with sample data so the team can test the app without an empty database.

- 2 test users
- 10 sample listings, electrical and electronics needs only
- Listing images hosted in the team Cloudinary

## Files touched

- `scripts/seed.js` - added. Clears the users and posts collections, then inserts the 2 test users and 10 sample listings.
- `scripts/uploadSeedImages.js` - added. One-time script that uploaded the 10 seed images to Cloudinary. Only needs to run again if the images get deleted.
- `package.json` - edited. Added two scripts, `seed` and `seed:images`.
- `scripts/README.md` - added. This file.

No models, routes, controllers, or views were changed.

## How to run

From the project root:

```bash
npm run seed
```

Safe to run more than once. It clears the old sample data first, then inserts fresh data.

## Test login

- Email: testuser1@example.com
- Password: password123

## Notes

- Test emails only, no real personal data.
- Listings are split 5 and 5 between the two test users, with spread-out dates and overlapping keywords, so search, filters, and sorting can be tested.
- Passwords are hashed through the User model pre-save hook.
- Sample comments will be added once the Comment schema lands.
- Needs `DB_STRING` in `config/.env`. The image upload script also needs `CLOUD_NAME`, `API_KEY`, and `API_SECRET`.
