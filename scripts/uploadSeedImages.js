// uploadSeedImages.js a one time setup, uploads the 10 seed images
// to Cloudinary so seed.js can use real Cloudinary URLs and IDs
// run it once from the project root: node scripts/uploadSeedImages.js
// it prints the image and cloudinaryId lines to paste into seed.js
// needs CLOUD_NAME, API_KEY and API_SECRET in config/.env

const cloudinary = require("cloudinary").v2;
require("dotenv").config({ path: "config/.env" });

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// public_id here matches the cloudinaryId already in seed.js
// url is the current Pexels link, Cloudinary fetches it and stores a copy
const seedImages = [
  {
    publicId: "seed/laptop-needed",
    url: "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&pl=w9ze&w=800&h=1000",
  },
  {
    publicId: "seed/gameboy-charger",
    url: "https://images.pexels.com/photos/19658253/pexels-photo-19658253/free-photo-of-nintendo-game-boy.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    publicId: "seed/usb-c-charger",
    url: "https://images.pexels.com/photos/5208772/pexels-photo-5208772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    publicId: "seed/lamp-repair",
    url: "https://images.pexels.com/photos/15664927/pexels-photo-15664927/free-photo-of-lamp-on-a-desk.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    publicId: "seed/tablet-needed",
    url: "https://images.pexels.com/photos/8534239/pexels-photo-8534239.jpeg?auto=compress&cs=tinysrgb&w=750",
  },
  {
    publicId: "seed/power-strip",
    url: "https://images.pexels.com/photos/8101107/pexels-photo-8101107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    publicId: "seed/headphones",
    url: "https://images.pexels.com/photos/210927/pexels-photo-210927.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    publicId: "seed/microwave-repair",
    url: "https://cdn.creazilla.com/photos/1597558/microwave-oven-photo-xl.jpeg",
  },
  {
    publicId: "seed/laptop-battery",
    url: "https://images.pexels.com/photos/7639373/pexels-photo-7639373.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    publicId: "seed/calculator",
    url: "https://images.pexels.com/photos/16825355/pexels-photo-16825355/free-photo-of-calculator-on-brown-background.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

async function uploadSeedImages() {
  try {
    for (const image of seedImages) {
      const result = await cloudinary.uploader.upload(image.url, {
        public_id: image.publicId,
        overwrite: true,
      });
      console.log(`image: "${result.secure_url}",`);
      console.log(`cloudinaryId: "${result.public_id}",`);
      console.log("");
    }
    console.log("All 10 uploaded. Paste each pair into seed.js in order.");
  } catch (err) {
    console.log(err);
  }
}

uploadSeedImages();
