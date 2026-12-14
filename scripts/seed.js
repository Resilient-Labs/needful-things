// seed.js - fills the DEV database with sample data so the team can test
// run it from the project root with: npm run seed
// it clears the users, listings and comments collections first, then inserts fresh
// sample data. Safe to re-run on dev only: it deletes ALL users, listings and comments
// in the database it connects to.

require("dotenv").config({ path: "config/.env" });
const mongoose = require("mongoose");
const User = require("../models/User");
const Listing = require("../models/Listing");
const Comment = require("../models/Comment");

if (!process.env.DB_STRING) {
  console.error("DB_STRING is not set in config/.env.");
  process.exit(1);
}

// two test users, test emails only, no real personal data
// passwords get hashed by the pre-save hook in models/User.js
const userData = [
  {
    userName: "testuser1",
    email: "testuser1@example.com",
    password: "password123",
    zipCode: "02119",
  },
  {
    userName: "testuser2",
    email: "testuser2@example.com",
    password: "password123",
    zipCode: "02130",
  },
];

// 10 sample donated electronics, matching models/Listing.js
// dates spread out so newest-first sorting has something to sort
// category must be one of: phones, computers, entertainment, wellness, camera, appliances
// condition must be one of: likeNew, good, fair, poor
// images live in the team Cloudinary under seed/ ids, uploaded once
// with scripts/uploadSeedImages.js
const listingData = [
  {
    title: "Laptop, good for school and video calls",
    brand: "Dell",
    category: "computers",
    condition: "good",
    whatsIncluded: "Laptop and charger",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177625/seed/laptop-needed.jpg",
    cloudinaryId: "seed/laptop-needed",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Game Boy Advance SP",
    brand: "Nintendo",
    category: "entertainment",
    condition: "fair",
    whatsIncluded: "Console and charger, no games",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177626/seed/gameboy-charger.jpg",
    cloudinaryId: "seed/gameboy-charger",
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
  },
  {
    title: "USB-C charging cable",
    brand: "Anker",
    category: "phones",
    condition: "likeNew",
    whatsIncluded: "One 6 ft USB-C to USB-C cable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177627/seed/usb-c-charger.jpg",
    cloudinaryId: "seed/usb-c-charger",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Desk lamp",
    brand: "IKEA",
    category: "appliances",
    condition: "good",
    whatsIncluded: "Lamp with LED bulb",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/lamp-repair.jpg",
    cloudinaryId: "seed/lamp-repair",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Tablet, holds a full charge",
    brand: "Samsung",
    category: "computers",
    condition: "good",
    whatsIncluded: "Tablet, case and charger",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/tablet-needed.jpg",
    cloudinaryId: "seed/tablet-needed",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Power strip with long cord",
    brand: "Belkin",
    category: "appliances",
    condition: "likeNew",
    whatsIncluded: "6-outlet power strip, 8 ft cord",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177629/seed/power-strip.jpg",
    cloudinaryId: "seed/power-strip",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Over-ear headphones",
    brand: "Sony",
    category: "entertainment",
    condition: "good",
    whatsIncluded: "Headphones and 3.5 mm cable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177630/seed/headphones.jpg",
    cloudinaryId: "seed/headphones",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Countertop microwave",
    brand: "Panasonic",
    category: "appliances",
    condition: "fair",
    whatsIncluded: "Microwave with glass turntable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/microwave-repair.jpg",
    cloudinaryId: "seed/microwave-repair",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Laptop, needs a new battery",
    brand: "Lenovo",
    category: "computers",
    condition: "poor",
    whatsIncluded: "Laptop only, works when plugged in",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/laptop-battery.jpg",
    cloudinaryId: "seed/laptop-battery",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Scientific calculator",
    brand: "Texas Instruments",
    category: "computers",
    condition: "likeNew",
    whatsIncluded: "Calculator with cover",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177632/seed/calculator.jpg",
    cloudinaryId: "seed/calculator",
    createdAt: new Date(),
  },
];

// sample comments, matching models/Comment.js
// listingIndex is the listing's position in listingData above (0 = the first one)
const commentData = [
  { listingIndex: 0, comment: "Is this still available? My daughter starts college in January." },
  { listingIndex: 0, comment: "Does the battery hold a charge without being plugged in?" },
  { listingIndex: 1, comment: "My son would love this. Can I pick it up this weekend?" },
  { listingIndex: 4, comment: "What size is the tablet screen?" },
  { listingIndex: 6, comment: "Do these have a microphone for video calls?" },
  { listingIndex: 7, comment: "Does it still heat evenly?" },
  { listingIndex: 9, comment: "Is this the TI-30X? That is the one my class allows." },
];

async function connectingSeedData() {
  try {
    // options silence Mongoose 5 deprecation warnings
    await mongoose.connect(process.env.DB_STRING, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
    });
    console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);

    // clear old data so every run starts clean
    await Comment.deleteMany({});
    await Listing.deleteMany({});
    await User.deleteMany({});
    console.log("Cleared old users, listings and comments");

    // insert users one by one with create(), not insertMany()
    // insertMany skips the pre-save hook, so passwords would not get hashed
    const users = [];
    for (const user of userData) {
      users.push(await User.create(user));
    }
    console.log(`Inserted ${users.length} test users`);

    // attach each listing to a test user, split 5 and 5
    const listings = listingData.map((listing, index) => ({
      ...listing,
      user: users[index % 2]._id,
    }));

    const savedListings = await Listing.insertMany(listings);
    console.log(`Inserted ${savedListings.length} sample listings`);

    // attach each sample comment to a listing by its position in listingData
    const comments = commentData.map((c) => ({
      listing: savedListings[c.listingIndex]._id,
      comment: c.comment,
    }));

    await Comment.insertMany(comments);
    console.log(`Inserted ${comments.length} sample comments`);

    console.log("Seed done. Test login: testuser1@example.com / password123");
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
}

connectingSeedData();