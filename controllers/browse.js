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

            const postTypes = Listing.schema.path("postType").enumValues
            const categories = Listing.schema.path("category").enumValues
            const conditions = Listing.schema.path("condition").enumValues

            res.render("browse.ejs", { 
                user:req.user, // protection(optional)
                listings, 
                query: req.query,
                postTypes,
                categories,
                conditions
            });
        }
        catch (err) {
            console.log(err)
            res.status(500).send("Could not load listings")
            req.flash("success", { msg: "Success! You are logged in."});
        }
    }
}