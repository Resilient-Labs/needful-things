// seed.js - fills the DEV database with sample data so the team can test
// run it from the project root with: npm run seed
// it deletes ALL users, listings and comments in the database it connects to, then inserts
// fresh sample data. Safe to re-run on dev only.

require("dotenv").config({ path: "config/.env" });



if (process.env.NODE_ENV === "production") {
  console.log("Seed is blocked in production");
  process.exit(1);
}

const mongoose = require("mongoose");
const User = require("../models/User");
const Listing = require("../models/Listing");
const Comment = require("../models/Comment");

if (!process.env.DB_STRING_DEV) {
  console.error("DB_STRING_DEV is not set in config/.env.");
  process.exit(1);
}

// two test users, test emails only, no real personal data
// passwords get hashed by the pre-save hook in models/User.js
const userData = [
  {
    name: "Test User One",
    userName: "testuser1",
    email: "testuser1@example.com",
    password: "password123",
    neighborhood: "Williamsburg",
  },
  {
    name: "Test User Two",
    userName: "testuser2",
    email: "testuser2@example.com",
    password: "password123",
  },
];

// used to spread createdAt out so newest-first sorting has something to sort
function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

const imageUrl = "https://res.cloudinary.com/ngvfjy9o/image/upload";

// 6 gives and 4 needs
// images live in the team Cloudinary under seed/ ids, uploaded once
// with scripts/uploadSeedImages.js
// no cloudinaryId here, so deleting a seed listing never removes a shared image
const listingData = [
  {
    postType: "give",
    title: "Laptop, good for school and video calls",
    brand: "Dell",
    category: "computers",
    condition: "good",
    description: "Laptop and charger. Works well for homework and video calls.",
    meetupSpot: "williamsburgh-library",
    img: `${imageUrl}/v1797177625/seed/laptop-needed.jpg`,
    createdAt: daysAgo(9),
  },
  {
    postType: "need",
    title: "Phone for job applications",
    category: "phones",
    description: "Looking for any working smartphone so employers can reach me.",
    meetupSpot: "dekalb-library",
    createdAt: daysAgo(8),
  },
  {
    postType: "give",
    title: "Game Boy Advance SP",
    brand: "Nintendo",
    category: "entertainment",
    condition: "fair",
    description: "Console and charger, no games.",
    meetupSpot: "stone-avenue-library",
    img: `${imageUrl}/v1797177626/seed/gameboy-charger.jpg`,
    status: "pending",
    createdAt: daysAgo(7),
  },
  {
    postType: "give",
    title: "USB-C charging cable",
    brand: "Anker",
    category: "phones",
    condition: "like new",
    description: "One 6 ft USB-C to USB-C cable.",
    meetupSpot: "paerdegat-library",
    img: `${imageUrl}/v1797177627/seed/usb-c-charger.jpg`,
    createdAt: daysAgo(6),
  },
  {
    postType: "need",
    title: "Camera for a photography class",
    category: "cameras",
    description: "A basic digital camera would help me finish my class projects.",
    meetupSpot: "cortelyou-library",
    createdAt: daysAgo(5),
  },
  {
    postType: "give",
    title: "Over-ear headphones",
    brand: "Sony",
    category: "entertainment",
    condition: "good",
    description: "Headphones and 3.5 mm cable.",
    meetupSpot: "homecrest-library",
    img: `${imageUrl}/v1797177630/seed/headphones.jpg`,
    createdAt: daysAgo(4),
  },
  {
    postType: "need",
    title: "Blood pressure monitor",
    category: "health and wellness",
    description: "Need to check my blood pressure at home.",
    meetupSpot: "dyker-library",
    status: "pending",
    createdAt: daysAgo(3),
  },
  {
    postType: "give",
    title: "Countertop microwave",
    category: "appliances",
    condition: "fair",
    description: "Microwave with glass turntable.",
    meetupSpot: "north-brooklyn-ymca",
    img: `${imageUrl}/v1797177631/seed/microwave-repair.jpg`,
    createdAt: daysAgo(2),
  },
  {
    postType: "need",
    title: "Laptop for online classes",
    category: "computers",
    description: "Starting classes soon and need a laptop that can run a browser.",
    meetupSpot: "brooklyn-college",
    createdAt: daysAgo(1),
  },
  {
    postType: "give",
    title: "Desk lamp",
    category: "appliances",
    condition: "good",
    description: "Lamp with LED bulb.",
    meetupSpot: "flatbush-ymca",
    img: `${imageUrl}/v1797177628/seed/lamp-repair.jpg`,
    createdAt: daysAgo(0),
  },
];

// one top-level comment per entry, always from the user who does NOT own the listing
// entries with a reply get one answer from the listing owner
// entries without a reply are left open to test the Reply button
const commentData = [
  {
    listingTitle: "Laptop, good for school and video calls",
    comment: "Is this laptop still available? I could pick it up Saturday at the library.",
    reply: "Yes! Saturday 2pm works, see you there.",
  },
  {
    listingTitle: "Phone for job applications",
    comment: "I have an old Android that still works. Would that help for applications?",
    reply: "That would be perfect. Can we meet at DeKalb library this week?",
  },
  {
    listingTitle: "Game Boy Advance SP",
    comment: "Does the Game Boy hold a charge? I can come by Friday after work.",
    reply: "It lasts a few hours. Marking it pending for you, Friday is good.",
  },
  {
    listingTitle: "Over-ear headphones",
    comment: "Do both sides of the headphones work? I'd use them for online classes.",
  },
  {
    listingTitle: "Desk lamp",
    comment: "Could I grab the desk lamp Sunday morning? I can meet at the Y.",
  },
];

async function connectingSeedData() {
  try {
    // options silence Mongoose 5 deprecation warnings
    await mongoose.connect(process.env.DB_STRING_DEV, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
    });

      const dbName = mongoose.connection.name;
      if (/prod|uat/i.test(dbName) && !process.argv.includes("--force")) {
      console.error(`Refusing to seed "${dbName}". Use --force only if you're sure.`);
      process.exit(1);
    }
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

    // attach each listing to a test user, split 5 and 5
    const listings = listingData.map((listing, index) => ({
      ...listing,
      user: users[index % 2]._id,
    }));

    const savedListings = await Listing.insertMany(listings);

    // create all top-level comments first, then the replies,
    // so every reply has a later createdAt than its parent
    const pendingReplies = [];
    for (const { listingTitle, comment, reply } of commentData) {
      const listing = savedListings.find((l) => l.title === listingTitle);
      if (!listing) {
        throw new Error(`No seed listing titled "${listingTitle}"`);
      }
      const commenter = users.find((u) => !u._id.equals(listing.user));
      const parent = await Comment.create({
        comment,
        listing: listing._id,
        user: commenter._id,
      });
      if (reply) {
        pendingReplies.push({
          comment: reply,
          listing: listing._id,
          user: listing.user,
          parent: parent._id,
        });
      }
    }

    for (const reply of pendingReplies) {
      await Comment.create(reply);
    }
    console.log(
      `Inserted ${users.length} users, ${savedListings.length} listings, ` +
        `${commentData.length} top-level comments and ${pendingReplies.length} replies`
    );
    console.log("Seed done. Test login: testuser1@example.com / password123");
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
}

connectingSeedData();
