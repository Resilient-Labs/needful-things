const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");
const listingsController = require("../controllers/listings");
const { ensureAuth, ensureGuest } = require("../middleware/auth");

// Catch multer errors (wrong file type, unexpected field) and send the user back with a message
const uploadImage = (req, res, next) => {
  upload.single("img")(req, res, (err) => {
    if (err) {
      console.log(err);
      req.flash("errors", { msg: "Photo must be a .jpg, .jpeg, or .png file." });
      return res.redirect("/listings/new");
    }
    next();
  });
};

//Listing Routes - simplified for now
router.get("/new", ensureAuth, listingsController.getNewListing);
router.get("/:id", ensureAuth, listingsController.getListing);
router.post("/", ensureAuth, upload.single("img"), listingsController.createListing);
router.put("/:id/status", ensureAuth, listingsController.updateStatus);
router.delete("/:id", ensureAuth, listingsController.deleteListing);

module.exports = router;
