
// uploadSeedImages.js - one time setup, uploads the seed images to Cloudinary
// so seed.js can use real Cloudinary URLs
// run it from the project root: node scripts/uploadSeedImages.js
// needs CLOUD_NAME, API_KEY and API_SECRET in config/.env
//
// safe to re-run: images that are already in Cloudinary are skipped,
// so only new entries get uploaded. it prints an img line for every image,
// with the real version number, to paste into seed.js
// one failed image doesn't stop the rest, failures are listed at the end
//
// to replace images that are already uploaded (for example after changing a url),
// run it with --overwrite: node scripts/uploadSeedImages.js --overwrite
 
const cloudinary = require("cloudinary").v2;
require("dotenv").config({ path: "config/.env" });
 
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});
 
// publicId is the name the image gets in Cloudinary (the seed/ folder)
// url is the source photo, Cloudinary fetches it and stores its own copy
// all 30 photos are from Unsplash (free to use under the Unsplash License,
// credit isn't required but each photographer is noted)
const OVERWRITE = process.argv.includes("--overwrite");
 
const seedImages = [
  // original 10, from Unsplash
  {
    // laptop on a desk, by Kevin Bhagat
    publicId: "seed/laptop-needed",
    url: "https://images.unsplash.com/photo-1535341000823-01aa350a4fbb?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // blue Game Boy Advance SP, by Marko Blazevic
    publicId: "seed/gameboy-charger",
    url: "https://images.unsplash.com/photo-1562514947-bf9cf8e45d4a?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // black USB-C cable, by Mika Baumeister
    publicId: "seed/usb-c-charger",
    url: "https://images.unsplash.com/photo-1595756630452-736bc8ef3693?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // grey desk lamp on a desk, by Samule Sun
    publicId: "seed/lamp-repair",
    url: "https://images.unsplash.com/photo-1524820801657-fd59673fbb05?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // tablet on a table, by Victor Carvalho
    publicId: "seed/tablet-needed",
    url: "https://images.unsplash.com/photo-1666964991741-ba1fa9b9bdb1?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white power strip, by Neven Krcmarek
    publicId: "seed/power-strip",
    url: "https://images.unsplash.com/photo-1508920291026-c344bbfca1ab?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Sony over-ear headphones, by Sayan Majhi
    publicId: "seed/headphones",
    url: "https://images.unsplash.com/photo-1689872072441-5aed6df99448?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white microwave, by Erik Mclean
    publicId: "seed/microwave-repair",
    url: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white USB laptop charger, by Mika Baumeister
    publicId: "seed/laptop-battery",
    url: "https://images.unsplash.com/photo-1596877445530-ad74838754c6?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Casio scientific calculator, by Gavin Allanwood
    publicId: "seed/calculator",
    url: "https://images.unsplash.com/photo-1757256137041-0aab889db199?fm=jpg&q=80&w=1200&fit=crop",
  },
 
  // 10 images for the 10 newest gives
  {
    // JBL Pulse 2 speaker, by Habib Dadkhah
    publicId: "seed/bluetooth-speaker",
    url: "https://images.unsplash.com/photo-1589273705736-1bd0a0bcf116?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // color ink printer, by Jakub Zerdzicki
    publicId: "seed/inkjet-printer",
    url: "https://images.unsplash.com/photo-1706895040634-62055892cbbb?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // black flat screen monitor on a desk, by Josh Sorenson
    publicId: "seed/computer-monitor",
    url: "https://images.unsplash.com/photo-1555940280-66bf87aa823d?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // black mechanical keyboard and grey wireless mouse, by Emilipothese
    publicId: "seed/keyboard-mouse",
    url: "https://images.unsplash.com/photo-1795437042885-b88eb08388f5?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // gray metal desk fan, by Siebe Warmoeskerken
    publicId: "seed/desk-fan",
    url: "https://images.unsplash.com/photo-1547099036-45fa8caf2152?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white and gray electric kettle, by Darryl Low
    publicId: "seed/electric-kettle",
    url: "https://images.unsplash.com/photo-1594026126778-2196083a0300?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Canon DSLR camera, by Quan Nguyen
    publicId: "seed/digital-camera",
    url: "https://images.unsplash.com/photo-1728974250843-e497f4b3bbef?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Motorola V3 flip phone in a hand, by Thai Nguyen
    publicId: "seed/flip-phone",
    url: "https://images.unsplash.com/photo-1599497986334-a17a0d25b76b?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Kindle held outdoors, by James Tarbotton (an older Unsplash photo, so its url looks different)
    publicId: "seed/e-reader",
    url: "https://images.unsplash.com/38/zEk8RJdmQrqja2XwbjgJ_DSC_2368.jpg?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // bathroom scale on a wooden table, by Joachim Schnurle
    publicId: "seed/bathroom-scale",
    url: "https://images.unsplash.com/photo-1646829873498-e874cfa27933?fm=jpg&q=80&w=1200&fit=crop",
  },
 
  // 10 more so no two listings share a photo
  {
    // silver Acer Chromebook, by Andrew Neel
    publicId: "seed/chromebook",
    url: "https://images.unsplash.com/photo-1522198763288-96e9f39904af?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // pink Nintendo DS, by Denise Jans
    publicId: "seed/nintendo-ds",
    url: "https://images.unsplash.com/photo-1632387955207-feda3020ab1c?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white USB-C cable, by Marcus Urbenz
    publicId: "seed/usb-c-cable-white",
    url: "https://images.unsplash.com/photo-1619459072761-496c0812331b?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // Turtle Beach Recon 50 gaming headset, by Curtis Berry
    publicId: "seed/gaming-headset",
    url: "https://images.unsplash.com/photo-1673669231301-09baa4d7761b?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // silver microwave on a kitchen counter, by Howard Bouchevereau
    publicId: "seed/small-microwave",
    url: "https://images.unsplash.com/photo-1615570640471-c3be64198dcb?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // black and white arm desk lamp, by Grant Ritchie
    publicId: "seed/adjustable-desk-lamp",
    url: "https://images.unsplash.com/photo-1543512214-4f76e81f8bfc?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white power strip on a wooden floor, by Claudio Schwarz
    publicId: "seed/power-strip-white",
    url: "https://images.unsplash.com/photo-1601467450590-8c3d11cde2fd?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // calculator on a table, by Behnam Norouzi
    publicId: "seed/graphing-calculator",
    url: "https://images.unsplash.com/photo-1668930185267-1f3c19851b5b?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // black Android tablet, by Proxyclick
    publicId: "seed/android-tablet",
    url: "https://images.unsplash.com/photo-1558959357-685f9c7ace7b?fm=jpg&q=80&w=1200&fit=crop",
  },
  {
    // white Apple USB-C laptop charger, by Homemade Media
    publicId: "seed/usb-c-laptop-charger",
    url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?fm=jpg&q=80&w=1200&fit=crop",
  },
];
 
async function uploadSeedImages() {
  const failed = [];
  let uploaded = 0;
  let skipped = 0;
 
  for (const image of seedImages) {
    try {
      const result = await cloudinary.uploader.upload(image.url, {
        public_id: image.publicId,
        overwrite: OVERWRITE,
      });
      if (result.existing) {
        skipped++;
      } else {
        uploaded++;
      }
      console.log(`${image.publicId}${result.existing ? " (already there)" : " (uploaded)"}`);
      console.log(`  img: "${result.secure_url}",`);
    } catch (err) {
      const message = (err && (err.message || (err.error && err.error.message))) || String(err);
      failed.push({ publicId: image.publicId, message });
      console.log(`${image.publicId} FAILED: ${message}`);
    }
  }
 
  console.log("");
  console.log(`Uploaded ${uploaded}, already there ${skipped}, failed ${failed.length}`);
  if (failed.length) {
    console.log("Swap the url for these and run again:");
    failed.forEach((f) => console.log(`  ${f.publicId}`));
    process.exitCode = 1;
  }
}
 
uploadSeedImages();