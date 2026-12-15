const mongoose = require("mongoose");

const ListingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
  },
  category: {
    type: String, 
    required: true,
    enum: [ 'phones', 'computers', 'entertainment', 'wellness', 'camera', 'appliances' ]
  },
  condition: { 
    type: String, 
    enum: [ 'likeNew', 'good', 'fair', 'poor' ],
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
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Listing", ListingSchema);
