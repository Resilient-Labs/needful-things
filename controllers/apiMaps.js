const Listing = require("../models/Listing");
const meetupSpots = require("../config/meetupSpots");
const buildFilter = require("../helpers/buildFilter");

module.exports = {
  //
  getMapPin: async (req, res) => {
    try {
      // get only available and pending posts + url filters
      const filter = buildFilter(req.query);
      //sending info from the db to the frontend
      const listings = await Listing.find(
        filter,
        "title category condition postType meetupSpot status img createdAt"
      );

      // Group the listings by meetup spot 
      //store in an array and show as label the number of items in the pin
      const spots = [];
      for (const spot of meetupSpots) {
        // no coordinates
        if (spot.lat === undefined || spot.lng === undefined) continue;
        //items at this place
        const here = listings.filter((item) => item.meetupSpot === spot.key);
        if (here.length === 0) continue; // no items at this spot (no pin)

        spots.push({
          key: spot.key,
          name: spot.name,
          address: spot.address,
          lat: spot.lat,
          lng: spot.lng,
          listings: here,
        });
      }

      // this sends the JSON to the map
      res.json(spots);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Map spots unable to load" });
    }
  },
};