const Listing = require("../models/Listing");
const meetupSpots = require("../config/meetupSpots");

// Placeholder filter until Semaj's helpers/buildFilter.js merges.
// When it lands, delete this function and use buildFilter(req.query).
function placeholderFilter(query) {
  const filter = { status: { $in: ["available", "pending"] } };

  if (query.category) {
    filter.category = query.category;
  }
  if (query.postType) {
    filter.postType = query.postType;
  }
  if (query.condition) {
    filter.condition = query.condition;
  }
  if (query.q) {
    const safeSearch = query.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.title = { $regex: safeSearch, $options: "i" };
  }

  return filter;
}

module.exports = {
  // GET /listings/map-data
  // Sends the Browse map one pin per listing as JSON.
  getMapData: async (req, res) => {
    try {
      const listings = await Listing.find(placeholderFilter(req.query)).lean();

      const spotsByKey = {};
      for (const spot of meetupSpots) {
        spotsByKey[spot.key] = spot;
      }

      const pins = [];
      for (const listing of listings) {
        const spot = spotsByKey[listing.meetupSpot];
        if (!spot) {
          continue;
        }

        pins.push({
          id: listing._id,
          title: listing.title,
          img: listing.img,
          category: listing.category,
          postType: listing.postType,
          status: listing.status,
          spotName: spot.name,
          address: spot.address,
          lat: spot.lat,
          lng: spot.lng,
        });
      }

      res.json(pins);
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: "Could not load map data" });
    }
  },
};