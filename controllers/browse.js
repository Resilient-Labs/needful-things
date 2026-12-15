const Listing = require("../models/Listing");

module.exports = {
    getListings: async (req, res) => {
        try {
            const listings = await Listing.find({ status: { $in: ["available", "pending"] } }).populate("user").sort({ createdAt: "desc" }).lean()
            res.render("browse.ejs", { listings: listings, user: req.user });
        }
        catch (err) {
            console.log(err)
            res.status(500).send("Could not load listings")
        }
    }
}
    
    
