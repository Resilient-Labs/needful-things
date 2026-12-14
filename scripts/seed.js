// seed.js - fills the database with sample data so the team can test
// run it from the project root with: npm run seed
// it clears the users and listings collections first, then inserts fresh
// sample data, so it is safe to run as many times as you want
// field names match models/Listing.js exactly

const mongoose = require("mongoose");
const User = require("../models/User");
const Listing = require("../models/Listing");
// const Comment = require("../models/Comment"); // add once Comment schema lands
require("dotenv").config({ path: "config/.env" });

// two test users, test emails only, no real personal data
// passwords get hashed by the pre-save hook in models/User.js
const userData = [
  {
    userName: "testuser1",
    email: "testuser1@example.com",
    password: "password123",
  },
  {
    userName: "testuser2",
    email: "testuser2@example.com",
    password: "password123",
  },
];

// 10 sample listings, electrical and electronics only
// every field below matches models/Listing.js
// category values come from the schema enum
// condition values come from the schema enum
// the user field gets filled in below once the test users exist
// dates spread out so newest-first sorting has something to sort
// images live in the team Cloudinary under seed/ ids, uploaded once
// with scripts/uploadSeedImages.js
const listingData = [
  {
    title: "Dell laptop, good for school",
    brand: "Dell",
    category: "computers",
    condition: "fair",
    whatsIncluded: "Laptop and charging cable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177625/seed/laptop-needed.jpg",
    cloudinaryId: "seed/laptop-needed",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Nintendo Game Boy Advance SP charger",
    brand: "Nintendo",
    category: "entertainment",
    condition: "good",
    whatsIncluded: "Charger only, Game Boy not included",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177626/seed/gameboy-charger.jpg",
    cloudinaryId: "seed/gameboy-charger",
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Anker USB-C phone charger cable",
    brand: "Anker",
    category: "phones",
    condition: "likeNew",
    whatsIncluded: "USB-C cable only, wall plug not included",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177627/seed/usb-c-charger.jpg",
    cloudinaryId: "seed/usb-c-charger",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
  },
  {
    title: "IKEA desk lamp, needs repair",
    brand: "IKEA",
    category: "appliances",
    condition: "poor",
    whatsIncluded: "Desk lamp and bulb",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/lamp-repair.jpg",
    cloudinaryId: "seed/lamp-repair",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Samsung tablet for homework",
    brand: "Samsung",
    category: "computers",
    condition: "good",
    whatsIncluded: "Tablet and charging cable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/tablet-needed.jpg",
    cloudinaryId: "seed/tablet-needed",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Belkin extension cord and power strip",
    brand: "Belkin",
    category: "appliances",
    condition: "likeNew",
    whatsIncluded: "Power strip with long extension cord",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177629/seed/power-strip.jpg",
    cloudinaryId: "seed/power-strip",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Sony wired headphones with mic",
    brand: "Sony",
    category: "entertainment",
    condition: "good",
    whatsIncluded: "Headphones with built-in mic",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177630/seed/headphones.jpg",
    cloudinaryId: "seed/headphones",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Panasonic microwave, stopped heating",
    brand: "Panasonic",
    category: "appliances",
    condition: "poor",
    whatsIncluded: "Microwave and glass turntable",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/microwave-repair.jpg",
    cloudinaryId: "seed/microwave-repair",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Dell replacement laptop battery",
    brand: "Dell",
    category: "computers",
    condition: "fair",
    whatsIncluded: "Replacement battery only",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/laptop-battery.jpg",
    cloudinaryId: "seed/laptop-battery",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Texas Instruments scientific calculator",
    brand: "Texas Instruments",
    category: "computers",
    condition: "likeNew",
    whatsIncluded: "Calculator with cover",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177632/seed/calculator.jpg",
    cloudinaryId: "seed/calculator",
    createdAt: new Date(),
  },
];

async function connectingSeedData() {
  try {
    await mongoose.connect(process.env.DB_STRING); // database connection
    console.log("Connected to MongoDB");

    // clear old seed data so every run starts clean
    await Listing.deleteMany({});
    await User.deleteMany({});
    // await Comment.deleteMany({}); // add once Comment schema lands
    console.log("Cleared old users and listings");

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

    await Listing.insertMany(listings); // insert all seed listings
    console.log(`Inserted ${listings.length} sample listings`);

    console.log("Seed done. Test login: testuser1@example.com / password123");
  } catch (err) {
    console.log(err);
  }
  await mongoose.disconnect(); // node process exits cleanly
}

connectingSeedData();
