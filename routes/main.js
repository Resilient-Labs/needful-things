const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth");
const homeController = require("../controllers/home");
const listingsController = require("../controllers/listings");
const profileController = require("../controllers/profile");
const browseController = require("../controllers/browse");
const { ensureAuth, ensureGuest } = require("../middleware/auth");

const apiController = require("../controllers/apiMaps");

//Main Routes - simplified for now

router.get("/", homeController.getIndex);
router.get("/profile", ensureAuth, profileController.getProfile);
router.put("/profile", ensureAuth, profileController.updateProfile);
router.get("/feed", ensureAuth, listingsController.getFeed);
router.get("/listings", ensureAuth, browseController.getListings);
router.get("/login", authController.getLogin);
router.post("/login", authController.postLogin);
router.get("/logout", authController.logout);
router.get("/signup", authController.getSignup);
router.post("/signup", authController.postSignup);
router.get("/map", ensureAuth, homeController.getShowMaps );
router.get("/api/mapPin", ensureAuth, apiController.getMapPin);

router.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

module.exports = router;
