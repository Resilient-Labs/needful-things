//import dependencies profile.js
const User = require('../models/User');
const Listing = require("../models/Listing");
//const profile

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
  gives: giveListings,
  needs: needListings,
  listings: [...giveListings, ...needListings],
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
      //lower case email address before saving it
      const email = req.body.email.trim().toLowerCase();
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
      res.redirect("/profile");
    } catch (err){
      console.log(err);
      req.flash("errors", { msg: "Couldn't update your profile."});
      res.redirect("/profile");
    }
  },
};