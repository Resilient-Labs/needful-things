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
const meetupSpots = require("../config/meetupSpots");

// each listing gets the neighborhood of its meetup spot, looked up by key
const neighborhoodBySpot = Object.fromEntries(
  meetupSpots.map((spot) => [spot.key, spot.neighborhood])
);

if (!process.env.DB_STRING_DEV) {
  console.error("DB_STRING_DEV is not set in config/.env.");
  process.exit(1);
}

// four test users, test emails only, no real personal data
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
  {
    name: "Test User Three",
    userName: "testuser3",
    email: "testuser3@example.com",
    password: "password123",
    neighborhood: "Flatbush",
  },
  {
    name: "Test User Four",
    userName: "testuser4",
    email: "testuser4@example.com",
    password: "password123",
  },
];

// used to spread createdAt out so newest-first sorting has something to sort
function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

const imageUrl = "https://res.cloudinary.com/ngvfjy9o/image/upload";

// 30 gives and 20 needs
// images live in the team Cloudinary under seed/ ids, uploaded
// with scripts/uploadSeedImages.js (all from Unsplash)
// urls are the ones printed by uploadSeedImages.js, re-paste them if you re-upload an image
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

  // 5 newer listings, each one gets comments from 2 different users (see commentData)
  {
    postType: "give",
    title: "Surge protector power strip",
    brand: "Belkin",
    category: "appliances",
    condition: "like new",
    description: "6-outlet power strip with a 4 ft cord.",
    meetupSpot: "flatbush-ymca",
    img: `${imageUrl}/v1797177629/seed/power-strip.jpg`,
    createdAt: daysAgo(14),
  },
  {
    postType: "give",
    title: "Graphing calculator",
    brand: "Texas Instruments",
    category: "computers",
    condition: "good",
    description: "TI-84 Plus with fresh batteries. Good for high school or college math.",
    meetupSpot: "brooklyn-college",
    img: `${imageUrl}/v1797536554/seed/graphing-calculator.jpg`,
    createdAt: daysAgo(13),
  },
  {
    postType: "need",
    title: "Tablet for reading and homework",
    category: "computers",
    description: "Any tablet that can open PDFs and connect to Wi-Fi would help my kids with school.",
    meetupSpot: "cortelyou-library",
    createdAt: daysAgo(12),
  },
  {
    postType: "give",
    title: "Laptop charger, 65W",
    brand: "Lenovo",
    category: "computers",
    condition: "good",
    description: "Round-tip 65W charger. Fits most older Lenovo ThinkPads.",
    meetupSpot: "williamsburgh-library",
    img: `${imageUrl}/v1797177631/seed/laptop-battery.jpg`,
    status: "pending",
    createdAt: daysAgo(11),
  },
  {
    postType: "need",
    title: "Webcam for video interviews",
    category: "computers",
    description: "My laptop camera is broken and I have interviews coming up.",
    meetupSpot: "dekalb-library",
    createdAt: daysAgo(10),
  },

  // 5 more listings, each with comments from 2 different users
  // tablet-needed is the last unused image from uploadSeedImages.js,
  // so the rest are needs (needs don't require an image)
  {
    postType: "give",
    title: "Tablet with case",
    brand: "Samsung",
    category: "computers",
    condition: "good",
    description: "10 inch tablet with a folding case and charger. Battery lasts most of a day.",
    meetupSpot: "homecrest-library",
    img: `${imageUrl}/v1797177628/seed/tablet-needed.jpg`,
    createdAt: daysAgo(15),
  },
  {
    postType: "need",
    title: "Basic phone for my mom",
    category: "phones",
    description: "She just needs something simple for calls and texts with big buttons.",
    meetupSpot: "paerdegat-library",
    createdAt: daysAgo(16),
  },
  {
    postType: "need",
    title: "Digital thermometer",
    category: "health and wellness",
    description: "Ours broke and I have two little kids at home.",
    meetupSpot: "dyker-library",
    status: "pending",
    createdAt: daysAgo(17),
  },
  {
    postType: "need",
    title: "Small TV or monitor",
    category: "entertainment",
    description: "Anything with an HDMI port for a shared room at our community center.",
    meetupSpot: "stone-avenue-library",
    createdAt: daysAgo(18),
  },
  {
    postType: "need",
    title: "Point-and-shoot cameras for a youth program",
    category: "cameras",
    description: "Running a photo walk for teens this spring. Even older cameras would help.",
    meetupSpot: "north-brooklyn-ymca",
    createdAt: daysAgo(19),
  },

  // 20 more listings (10 gives, 10 needs), no comments yet
  // every seed image is already in use, so these gives reuse the photo
  // that best matches the item until new images are uploaded
  // several use the new meetup spots, which must be added to config/meetupSpots.js first
  {
    postType: "give",
    title: "Chromebook for school",
    brand: "Acer",
    category: "computers",
    condition: "good",
    description: "11 inch Chromebook with charger. Reset and ready to sign in.",
    meetupSpot: "kings-highway-library",
    img: `${imageUrl}/v1797536547/seed/chromebook.jpg`,
    createdAt: daysAgo(20),
  },
  {
    postType: "give",
    title: "Gaming headset",
    brand: "Turtle Beach",
    category: "entertainment",
    condition: "good",
    description: "Wired headset with mic. Works with PC and most consoles.",
    meetupSpot: "sunset-park-library",
    img: `${imageUrl}/v1797536549/seed/gaming-headset.jpg`,
    createdAt: daysAgo(21),
  },
  {
    postType: "give",
    title: "USB-C cable, 3 ft",
    brand: "Belkin",
    category: "phones",
    condition: "like new",
    description: "Short white USB-C cable, barely used.",
    meetupSpot: "park-slope-library",
    img: `${imageUrl}/v1797536548/seed/usb-c-cable-white.jpg`,
    createdAt: daysAgo(22),
  },
  {
    postType: "give",
    title: "Adjustable desk lamp",
    category: "appliances",
    condition: "fair",
    description: "Black and white arm lamp that folds and tilts. Some scuffs but works fine.",
    meetupSpot: "bay-ridge-library",
    img: `${imageUrl}/v1797536551/seed/adjustable-desk-lamp.jpg`,
    status: "pending",
    createdAt: daysAgo(23),
  },
  {
    postType: "give",
    title: "Small microwave",
    category: "appliances",
    condition: "good",
    description: "Compact silver microwave, good for a dorm or small kitchen.",
    meetupSpot: "brighton-beach-library",
    img: `${imageUrl}/v1797536550/seed/small-microwave.jpg`,
    createdAt: daysAgo(24),
  },
  {
    postType: "give",
    title: "White power strip",
    category: "appliances",
    condition: "like new",
    description: "Multi-outlet strip with an on/off switch and a long cord.",
    meetupSpot: "bushwick-library",
    img: `${imageUrl}/v1797536552/seed/power-strip-white.jpg`,
    createdAt: daysAgo(25),
  },
  {
    postType: "give",
    title: "Scientific calculator",
    brand: "Casio",
    category: "computers",
    condition: "like new",
    description: "Solar powered, allowed on most standardized tests.",
    meetupSpot: "brooklyn-college",
    img: `${imageUrl}/v1797177632/seed/calculator.jpg`,
    createdAt: daysAgo(26),
  },
  {
    postType: "give",
    title: "Android tablet",
    category: "computers",
    condition: "fair",
    description: "8 inch tablet. Battery is weaker now but fine plugged in or for a few hours.",
    meetupSpot: "greenpoint-library",
    img: `${imageUrl}/v1797536555/seed/android-tablet.jpg`,
    createdAt: daysAgo(27),
  },
  {
    postType: "give",
    title: "Nintendo DS Lite",
    brand: "Nintendo",
    category: "entertainment",
    condition: "fair",
    description: "Pink DS Lite with stylus and charger. Hinge is a little loose.",
    meetupSpot: "central-library",
    img: `${imageUrl}/v1797536547/seed/nintendo-ds.jpg`,
    status: "pending",
    createdAt: daysAgo(28),
  },
  {
    postType: "give",
    title: "USB-C laptop charger",
    brand: "Apple",
    category: "computers",
    condition: "good",
    description: "White Apple USB-C charger. Works with MacBooks and most other USB-C laptops.",
    meetupSpot: "bedford-stuyvesant-ymca",
    img: `${imageUrl}/v1797536556/seed/usb-c-laptop-charger.jpg`,
    createdAt: daysAgo(29),
  },
  {
    postType: "need",
    title: "Printer for job applications",
    category: "computers",
    description: "Need to print resumes and forms at home. Any working printer helps.",
    meetupSpot: "prospect-park-ymca",
    createdAt: daysAgo(30),
  },
  {
    postType: "need",
    title: "Smartphone to get school updates",
    category: "phones",
    description: "My kids' school sends everything through an app and my phone is too old to run it.",
    meetupSpot: "bushwick-library",
    createdAt: daysAgo(31),
  },
  {
    postType: "need",
    title: "Rice cooker",
    category: "appliances",
    description: "Small rice cooker for a family of four.",
    meetupSpot: "sunset-park-library",
    createdAt: daysAgo(32),
  },
  {
    postType: "need",
    title: "Digital camera for family photos",
    category: "cameras",
    description: "Want to take better photos of my kids than my old phone can.",
    meetupSpot: "bay-ridge-library",
    createdAt: daysAgo(33),
  },
  {
    postType: "need",
    title: "Heating pad",
    category: "health and wellness",
    description: "Looking for an electric heating pad for back pain.",
    meetupSpot: "brighton-beach-library",
    status: "pending",
    createdAt: daysAgo(34),
  },
  {
    postType: "need",
    title: "Bluetooth speaker",
    category: "entertainment",
    description: "For music at our block's community garden.",
    meetupSpot: "greenpoint-library",
    createdAt: daysAgo(35),
  },
  {
    postType: "need",
    title: "Keyboard and mouse",
    category: "computers",
    description: "Got a desktop donated but it came without a keyboard or mouse.",
    meetupSpot: "kings-highway-library",
    createdAt: daysAgo(36),
  },
  {
    postType: "need",
    title: "iPhone charger",
    category: "phones",
    description: "Lightning cable and wall block. Mine stopped working.",
    meetupSpot: "park-slope-library",
    createdAt: daysAgo(37),
  },
  {
    postType: "need",
    title: "Box fan",
    category: "appliances",
    description: "Top floor apartment gets really hot in the summer.",
    meetupSpot: "central-library",
    createdAt: daysAgo(38),
  },
  {
    postType: "need",
    title: "Camera and tripod for a school film project",
    category: "cameras",
    description: "My daughter's class is making short films and she needs something to shoot with.",
    meetupSpot: "bedford-stuyvesant-ymca",
    createdAt: daysAgo(39),
  },

  // 10 gives with their own Unsplash photos (the 10 new images in uploadSeedImages.js)
  // a mix of every condition, at meetup spots no other listing uses yet
  {
    postType: "give",
    title: "Portable Bluetooth speaker",
    brand: "JBL",
    category: "entertainment",
    condition: "like new",
    description: "Waterproof speaker with charging cable. Battery lasts all day.",
    meetupSpot: "fdny-engine-211",
    img: `${imageUrl}/v1797533569/seed/bluetooth-speaker.jpg`,
    createdAt: daysAgo(40),
  },
  {
    postType: "give",
    title: "Color inkjet printer",
    category: "computers",
    condition: "fair",
    description: "Prints and scans. Black ink is about half full, color is low.",
    meetupSpot: "fdny-engine-231",
    img: `${imageUrl}/v1797533570/seed/inkjet-printer.jpg`,
    createdAt: daysAgo(41),
  },
  {
    postType: "give",
    title: "24 inch computer monitor",
    category: "computers",
    condition: "good",
    description: "1080p monitor with HDMI and power cables. Small scratch on the stand.",
    meetupSpot: "empire-state-university",
    img: `${imageUrl}/v1797533571/seed/computer-monitor.jpg`,
    status: "pending",
    createdAt: daysAgo(42),
  },
  {
    postType: "give",
    title: "Mechanical keyboard and wireless mouse",
    category: "computers",
    condition: "good",
    description: "Keyboard and mouse set, mouse takes one AA battery. Works with Windows or Mac.",
    meetupSpot: "mercy-college",
    img: `${imageUrl}/v1797533573/seed/keyboard-mouse.jpg`,
    createdAt: daysAgo(43),
  },
  {
    postType: "give",
    title: "Metal desk fan",
    category: "appliances",
    condition: "poor",
    description: "Works on low and medium only, high setting is broken. Still moves air fine.",
    meetupSpot: "fdny-engine-255",
    img: `${imageUrl}/v1797533574/seed/desk-fan.jpg`,
    createdAt: daysAgo(44),
  },
  {
    postType: "give",
    title: "Electric kettle",
    category: "appliances",
    condition: "like new",
    description: "1.7 liter kettle, used twice. Got a duplicate as a gift.",
    meetupSpot: "park-slope-armory-ymca",
    img: `${imageUrl}/v1797533577/seed/electric-kettle.jpg`,
    createdAt: daysAgo(45),
  },
  {
    postType: "give",
    title: "DSLR camera with SD card",
    brand: "Canon",
    category: "cameras",
    condition: "good",
    description: "Camera body with a 16 GB SD card, battery and charger. No lens included.",
    meetupSpot: "dodge-ymca",
    img: `${imageUrl}/v1797533578/seed/digital-camera.jpg`,
    createdAt: daysAgo(46),
  },
  {
    postType: "give",
    title: "Flip phone",
    brand: "Motorola",
    category: "phones",
    condition: "poor",
    description: "Screen has a crack in the corner but calls and texts work. Unlocked, no charger.",
    meetupSpot: "fdny-engine-246",
    img: `${imageUrl}/v1797533579/seed/flip-phone.jpg`,
    createdAt: daysAgo(47),
  },
  {
    postType: "give",
    title: "Kindle e-reader",
    brand: "Amazon",
    category: "entertainment",
    condition: "fair",
    description: "Older Kindle with a keyboard, reset to factory settings. Some wear on the back.",
    meetupSpot: "fdny-engine-330",
    img: `${imageUrl}/v1797533580/seed/e-reader.jpg`,
    status: "pending",
    createdAt: daysAgo(48),
  },
  {
    postType: "give",
    title: "Digital bathroom scale",
    category: "health and wellness",
    condition: "good",
    description: "Battery powered scale, battery included.",
    meetupSpot: "fdny-engine-242",
    img: `${imageUrl}/v1797533581/seed/bathroom-scale.jpg`,
    createdAt: daysAgo(49),
  },
];

// each entry is one listing and its top-level comments
// every comment comes from a different user who does NOT own the listing
// a comment with a reply gets one answer from the listing owner
// comments without a reply are left open to test the Reply button
const commentData = [
  {
    listingTitle: "Laptop, good for school and video calls",
    comments: [
      {
        comment: "Is this laptop still available? I could pick it up Saturday at the library.",
        reply: "Yes! Saturday 2pm works, see you there.",
      },
    ],
  },
  {
    listingTitle: "Phone for job applications",
    comments: [
      {
        comment: "I have an old Android that still works. Would that help for applications?",
        reply: "That would be perfect. Can we meet at DeKalb library this week?",
      },
    ],
  },
  {
    listingTitle: "Game Boy Advance SP",
    comments: [
      {
        comment: "Does the Game Boy hold a charge? I can come by Friday after work.",
        reply: "It lasts a few hours. Marking it pending for you, Friday is good.",
      },
    ],
  },
  {
    listingTitle: "Over-ear headphones",
    comments: [
      { comment: "Do both sides of the headphones work? I'd use them for online classes." },
    ],
  },
  {
    listingTitle: "Desk lamp",
    comments: [
      { comment: "Could I grab the desk lamp Sunday morning? I can meet at the Y." },
    ],
  },

  // the 5 listings with comments from 2 different users
  {
    listingTitle: "Surge protector power strip",
    comments: [
      {
        comment: "Does it still have the surge light? I need one for my desk setup.",
        reply: "Yes, the light comes on when it's plugged in. Want to meet at the Y Thursday?",
      },
      { comment: "If the first person passes on it, I'd love to take it." },
    ],
  },
  {
    listingTitle: "Graphing calculator",
    comments: [
      {
        comment: "My daughter needs one for algebra. Is it still available?",
        reply: "It is! I'm on campus Monday and Wednesday afternoons.",
      },
      {
        comment: "Does it come with the USB cable for loading programs?",
        reply: "No cable, sorry. Just the calculator and slide cover.",
      },
    ],
  },
  {
    listingTitle: "Tablet for reading and homework",
    comments: [
      {
        comment: "I have an older iPad with a cracked corner, but the screen works fine. Interested?",
        reply: "Yes please! A cracked corner is no problem.",
      },
      { comment: "I might have a Fire tablet too if that one falls through." },
    ],
  },
  {
    listingTitle: "Laptop charger, 65W",
    comments: [
      {
        comment: "Will this fit a ThinkPad T430? Mine just stopped charging.",
        reply: "It should, the T430 uses the round tip. Marked it pending for you.",
      },
      { comment: "Do you have a USB-C one by any chance?" },
    ],
  },
  {
    listingTitle: "Webcam for video interviews",
    comments: [
      { comment: "I have a Logitech C270 I don't use anymore. Want it?" },
      { comment: "I've got a spare webcam too, happy to help if you still need one." },
    ],
  },
  {
    listingTitle: "Tablet with case",
    comments: [
      {
        comment: "Would this work for online classes? My son needs something for school.",
        reply: "It runs Chrome and Zoom fine. Want to meet at Homecrest this weekend?",
      },
      { comment: "Is the screen cracked anywhere? Asking for my grandmother." },
    ],
  },
  {
    listingTitle: "Basic phone for my mom",
    comments: [
      {
        comment: "I have an old flip phone that still holds a charge. Want it?",
        reply: "A flip phone would be perfect for her. Thank you!",
      },
      { comment: "I can bring a spare charger too if you need one." },
    ],
  },
  {
    listingTitle: "Digital thermometer",
    comments: [
      {
        comment: "I have an extra one still in the box. I can meet you tomorrow.",
        reply: "Thank you so much, marking it pending. Tomorrow at 5 works.",
      },
      { comment: "I have one too if that falls through, just let me know." },
    ],
  },
  {
    listingTitle: "Small TV or monitor",
    comments: [
      { comment: "I have a 24 inch monitor with HDMI. No speakers though, is that okay?" },
      {
        comment: "We're replacing a 32 inch TV at work next month. I can save it for you.",
        reply: "That would be amazing, please do!",
      },
    ],
  },
  {
    listingTitle: "Point-and-shoot cameras for a youth program",
    comments: [
      { comment: "I have two old Canon cameras with SD cards. Happy to donate both." },
      { comment: "Love this idea. I'll ask around my building for more." },
    ],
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

    // attach each listing to a test user, rotating through all of them,
    // and copy the neighborhood from its meetup spot
    const listings = listingData.map((listing, index) => ({
      ...listing,
      neighborhood: neighborhoodBySpot[listing.meetupSpot],
      user: users[index % users.length]._id,
    }));

    const savedListings = await Listing.insertMany(listings);

    // create all top-level comments first, then the replies,
    // so every reply has a later createdAt than its parent
    let topLevelCount = 0;
    const pendingReplies = [];
    for (const { listingTitle, comments } of commentData) {
      const listing = savedListings.find((l) => l.title === listingTitle);
      if (!listing) {
        throw new Error(`No seed listing titled "${listingTitle}"`);
      }

      // everyone except the owner, in order, so each comment gets a different user
      const commenters = users.filter((u) => !u._id.equals(listing.user));
      if (comments.length > commenters.length) {
        throw new Error(`"${listingTitle}" has more comments than available commenters`);
      }

      for (const [i, { comment, reply }] of comments.entries()) {
        const parent = await Comment.create({
          comment,
          listing: listing._id,
          user: commenters[i]._id,
        });
        topLevelCount++;
        if (reply) {
          pendingReplies.push({
            comment: reply,
            listing: listing._id,
            user: listing.user,
            parent: parent._id,
          });
        }
      }
    }

    for (const reply of pendingReplies) {
      await Comment.create(reply);
    }
    console.log(
      `Inserted ${users.length} users, ${savedListings.length} listings, ` +
        `${topLevelCount} top-level comments and ${pendingReplies.length} replies`
    );
    console.log("Seed done. Test login: testuser1@example.com / password123");
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
}

connectingSeedData();