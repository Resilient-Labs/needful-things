const mongoose = require("mongoose");
const meetupSpots = require("../config/meetupSpots");

const ListingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
  },
  description: {
    type: String,
  },
  category: {
    type: String, 
    required: true,
    enum: [ 'phones', 'computers', 'entertainment', 'appliances', 'cameras', 'health and wellness' ]
  },
  condition: { 
    type: String, 
    enum: [ 'like new', 'good', 'fair', 'poor' ],
    required: function() {
      return this.postType === "give"
    }, 
  },
  postType: {
    type: String, 
    enum: ['give', 'need'],
    required: true,
  },
  meetupSpot: {
    type: String,
    required: true,
    enum: meetupSpots.map((spot) => spot.key),
  },
  status: {
    type: String,
    enum: ['available', 'pending'], 
    default: 'available',
  },
  img: {
    type: String,
    required: function() {
      return this.postType === "give"
    },
  },
  cloudinaryId: {
    type: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Listing", ListingSchema);
