// seed.js - fills the database with sample data so the team can test
// run it from the project root with: npm run seed
// it clears the users and posts collections first, then inserts fresh
// sample data, so it is safe to run as many times as you want

const mongoose = require("mongoose");
const User = require("../models/User");
const Post = require("../models/Post");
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

// 10 sample listings, electrical and electronics needs only
// the user field gets filled in below once the test users exist
// dates spread out so newest-first sorting has something to sort
// likes varied so sorting by likes can be tested too
// images live in the team Cloudinary under seed/ ids, uploaded once
// with scripts/uploadSeedImages.js
const postData = [
  {
    title: "Laptop for school, anything that runs a browser",
    caption:
      "Starting classes in January and my old laptop died. Does not need to be fancy, just needs to handle docs, email, and video calls. Astoria area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177625/seed/laptop-needed.jpg",
    cloudinaryId: "seed/laptop-needed",
    likes: 12,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Charger for an old Game Boy Advance SP",
    caption:
      "Found my childhood Game Boy in a drawer but the charger is long gone. It is the SP model with the folding screen, odd plug shape. Jackson Heights area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177626/seed/gameboy-charger.jpg",
    cloudinaryId: "seed/gameboy-charger",
    likes: 25,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Phone charger, USB-C, mine just died",
    caption:
      "Cable frayed at the neck and stopped charging last night. Any spare USB-C cable works, I have the wall plug. Sunnyside area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177627/seed/usb-c-charger.jpg",
    cloudinaryId: "seed/usb-c-charger",
    likes: 3,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Lamp repair, switch clicks but no light",
    caption:
      "Desk lamp stopped turning on. Tried a new bulb already. Probably the switch or the cord, I do not know enough to open it safely. Elmhurst area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/lamp-repair.jpg",
    cloudinaryId: "seed/lamp-repair",
    likes: 7,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Tablet for my kid's homework",
    caption:
      "School sends assignments through an app now and we share one phone. An older tablet that still holds a charge would help a lot. Corona area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177628/seed/tablet-needed.jpg",
    cloudinaryId: "seed/tablet-needed",
    likes: 18,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Extension cord and power strip for a small room",
    caption:
      "One outlet in the whole bedroom and it is behind the bed. A power strip with a long cord would fix my setup. Astoria area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177629/seed/power-strip.jpg",
    cloudinaryId: "seed/power-strip",
    likes: 2,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Headphones for online classes",
    caption:
      "Taking evening classes from a shared apartment. Any wired headphones with a mic, even basic ones, would make a difference. Jackson Heights area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177630/seed/headphones.jpg",
    cloudinaryId: "seed/headphones",
    likes: 9,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Microwave stopped heating, repair advice or help",
    caption:
      "Lights and turntable work but food comes out cold. Trying to figure out if it is worth fixing before I replace it. Sunnyside area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/microwave-repair.jpg",
    cloudinaryId: "seed/microwave-repair",
    likes: 5,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Laptop battery replacement help",
    caption:
      "Battery is swollen and the trackpad is lifting. I have the replacement battery, just nervous about opening the case myself. Elmhurst area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177631/seed/laptop-battery.jpg",
    cloudinaryId: "seed/laptop-battery",
    likes: 14,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Scientific calculator for an exam next week",
    caption:
      "Exam allows a scientific calculator but not a phone. Borrowing one for a week is fine too, I will bring it right back. Corona area.",
    image: "https://res.cloudinary.com/ngvfjy9o/image/upload/v1797177632/seed/calculator.jpg",
    cloudinaryId: "seed/calculator",
    likes: 6,
    createdAt: new Date(),
  },
];

async function connectingSeedData() {
  try {
    await mongoose.connect(process.env.DB_STRING); // database connection
    console.log("Connected to MongoDB");

    // clear old seed data so every run starts clean
    await Post.deleteMany({});
    await User.deleteMany({});
    // await Comment.deleteMany({}); // add once Comment schema lands
    console.log("Cleared old users and posts");

    // insert users one by one with create(), not insertMany()
    // insertMany skips the pre-save hook, so passwords would not get hashed
    const users = [];
    for (const user of userData) {
      users.push(await User.create(user));
    }
    console.log(`Inserted ${users.length} test users`);

    // attach each listing to a test user, split 5 and 5
    const posts = postData.map((post, index) => ({
      ...post,
      user: users[index % 2]._id,
    }));

    await Post.insertMany(posts); // insert all seed listings
    console.log(`Inserted ${posts.length} sample listings`);

    console.log("Seed done. Test login: testuser1@example.com / password123");
  } catch (err) {
    console.log(err);
  }
  await mongoose.disconnect(); // node process exits cleanly
}

connectingSeedData();
