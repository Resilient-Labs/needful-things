//import dependencies profile.js
const User = require('../models/User');
const Listing = require("../models/Listing");
const validator = require("validator");
const meetupSpots = require("../config/meetupSpots");
module.exports = {
  getProfile: async (req, res) => {
    try {
      //name giveListing and needListing 
      const giveListings = await Listing.find({
        user: req.user.id,
        postType: "give",
      }).sort({ createdAt: "desc" }); //do we want sorting by order 

      const needListings = await Listing.find({
        user: req.user.id,
        postType: "need",
      }).sort({ createdAt: "desc" });

      const neighborhoodBySpot = {}
      meetupSpots.forEach((spot)=>{
        neighborhoodBySpot[spot.key] = spot.neighborhood
      })
     res.render("profile.ejs", {
  gives: giveListings,
  needs: needListings,
  listings: [...giveListings, ...needListings],
  neighborhoodBySpot, 
  user: req.user,
});
    } catch (err) {
      console.log(err);
      res.status(500).send("Server Error");
    }
  },
  updateProfile: async (req,res) => {
    try {
      const { name, userName,neighborhood } = req.body;
      //add normalized email - keep it the same as auth.js 
      // - removed lower case email bit since validator already include that feature - Dec.16.2026
      if (!req.body.email || !validator.isEmail(req.body.email)) {
          req.flash("errors", { msg: "Please enter a valid email address." });
          return res.redirect("/profile");
      }
      const email = validator.normalizeEmail(req.body.email, { gmail_remove_dots: false,});
      const taken = await User.findOne({ 
        _id: { $ne: req.user.id },
        $or:[
          { email: email },
          { userName: userName }
        ]
      });
      
      if (taken) {
        req.flash("errors", { msg: "That email or username is already taken."});
        return res.redirect("/profile");
      }

      await User.findByIdAndUpdate(req.user.id, { name, userName, email, neighborhood});
      req.flash("success", { msg: "Profile updated." });
      res.redirect("/profile");
    } catch (err){
      console.log(err);
      req.flash("errors", { msg: "Couldn't update your profile."});
      res.redirect("/profile");
    }
  },
};