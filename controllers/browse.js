const Listing = require("../models/Listing");
const buildFilter = require("../helpers/buildFilter");

module.exports = {
    getListings: async (req, res) => {
        try {
            const filter = buildFilter(req.query)
            const listings = await Listing.find(filter)
            .populate({
                path: "user",
                select: "name userName neighborhood"}) //Mongoose used spaces (NOT COMMAS) when specifying multiple fields in a string
            .sort({ createdAt: "desc" })
            .lean()

            res.render("browse.ejs", { 
                user:req.user, // protection(optional)
                listings, 
                query: req.query 
            });
        }
        catch (err) {
            console.log(err)
            res.status(500).send("Could not load listings")
        }
    }
}