//import dependencies profile.js
const User = require('../models/User');
const Listing = require("../models/Listing");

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

      res.render("profile.ejs", {
        giveListings: giveListings,
        needListings: needListings,
        user: req.user,
      });
    } catch (err) {
      console.log(err);
      res.status(500).send("Server Error");
    }
  },
  updateProfile: async (req,res) => {
    try {
      const { userName, email, neighborhood } = req.body;

      const taken = await User.findOne({ email: email, _id: { $ne: req.user.id }});
      if (taken) {
        req.flash("errors", { msg: "That email is already in use."});
        return res.redirect("/profile");
      }
      await User.findByIdAndUpdate(req.user.id, { userName, email, neighborhood});
      res.redirect("/profile");
    } catch (err){
      console.log(err);
      req.flash("errors", { msg: "Couldn't update your profile."});
      res.redirect("/profile");
    }
  },
};