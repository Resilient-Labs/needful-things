const mongoose = require("mongoose");

const ListingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  brand: {
    type: String, 
    required: true
  },
  category: {
    type: String, 
    required: true,
    enum: [ 'phones', 'computers', 'entertainment', 'wellness', 'camera', 'appliances' ]
  },
  condition: { 
    type: String, 
    enum: [ 'likeNew', 'good', 'fair', 'poor' ] 
  },
  whatsIncluded: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  cloudinaryId: {
    type: String,
    required: true,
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
