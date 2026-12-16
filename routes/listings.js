const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");
const listingsController = require("../controllers/listings");
const mapController = require("../controllers/map");
const { ensureAuth, ensureGuest } = require("../middleware/auth");

//Listing Routes - simplified for now
router.get("/new", ensureAuth, listingsController.getNewListing);
router.get("/map-data", ensureAuth, mapController.getMapData);
router.get("/:id", ensureAuth, listingsController.getListing);
router.post("/", ensureAuth, upload.single("img"), listingsController.createListing);
router.put("/:id/status", ensureAuth, listingsController.updateStatus);
router.delete("/:id", ensureAuth, listingsController.deleteListing);

module.exports = router;
