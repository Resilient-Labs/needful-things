const Listing = require("../models/Listing");

module.exports = {
  getIndex: (req, res) => {
    res.render("index.ejs");
  },
  getShowMaps: (req, res) => {
    //options from models/listing.js
    res.render("showMaps.ejs",{
      postTypes: Listing.schema.path("postType").enumValues,
      categories: Listing.schema.path("category").enumValues,
      conditions: Listing.schema.path("condition").enumValues,
      selected: req.query,
    });
    
    
  },
};
