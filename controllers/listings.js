const cloudinary = require('../middleware/cloudinary');
const Listing = require('../models/Listing');
const Comment = require('../models/Comment');
const meetupSpots = require('../config/meetupSpots');

const getComments = async (listingId) => {
  const allComments = await Comment.find({ listing: listingId})
        .sort({ createdAt: 'asc' })
        .populate('user', 'name userName')
        .lean();
  const comments = allComments
    .filter((comment) => !comment.parent)
    .map((comment) => 
      Object.assign({}, comment, {
        replies: allComments.filter((reply) => reply.parent && reply.parent.toString() === comment._id.toString(),
      ),
    }),
  );
  return comments
};

module.exports = {
  getNewListing: (req, res) => {
    res.render('createPost.ejs', { user: req.user, meetupSpots: meetupSpots });
  },
  getListing: async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id)
        .populate('user', 'name userName neighborhood')
        .lean();
      if (!listing) {
        return res.redirect('/listings');
      }
      const spot = meetupSpots.find((place) => place.key === listing.meetupSpot);
      const comments = await getComments(req.params.id);

      res.render('listing.ejs', {
        listing: listing,
        spot: spot,
        comments: comments,
        user: req.user,
      });
    } catch (err) {
      console.log(err);
      res.redirect('/listings');
    }
  },
  createListing: async (req, res) => {
    try {
      let img;
      let cloudinaryId;

      if (req.file) {
         
        const result = await cloudinary.uploader.upload(req.file.path);
        img = result.secure_url;
        cloudinaryId = result.public_id;
      }
      const details = [
        req.body.description,
        req.body.specifications && `Specifications: ${req.body.specifications}`,
        req.body.whatsIncluded && `What's included: ${req.body.whatsIncluded}`,
      ]
        .filter(Boolean)
        .join("\n\n");
      await Listing.create({
        postType: req.body.postType,
        title: req.body.title,
        category: req.body.category,
        description: details,
        condition: req.body.condition || undefined,
        brand: req.body.brand,
        meetupSpot: req.body.meetupSpot,
        img: img,
        cloudinaryId: cloudinaryId,
        user: req.user.id,
      });
      req.flash("success", { msg: "Successfully created a new listing!"});
      res.redirect('/listings');
    } catch (err) {
      console.log(err);
      req.flash("errors", { msg: "Something went wrong creating your post. Please check the required fields and try again." });
      res.redirect('/listings/new');
    }
  },
  updateStatus: async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      if (!listing || listing.user.toString() !== req.user.id) {
        return res.redirect('/profile');
      }
      if (req.body.status !== 'available' && req.body.status !== 'pending') {
        return res.redirect('/profile');
      }
      await Listing.findOneAndUpdate(
        { _id: req.params.id },
        { status: req.body.status },
      );
      if (req.body.status == 'available'){
        req.flash("success", { msg: "Successfully changed status to 'available'!"});
      }
      if (req.body.status == 'pending'){
        req.flash("success", { msg: "Successfully changed status to 'pending'!"})
      }
      res.redirect('/profile');
    } catch (error) {
      console.log(error);
      res.redirect('/profile');
    }
  },
  deleteListing: async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      // Find listing by id
      if (!listing || listing.user.toString() !== req.user.id) {
        return res.redirect('/profile');
      }

      if (listing.cloudinaryId) {
        await cloudinary.uploader.destroy(listing.cloudinaryId);
      }
      await Comment.deleteMany({ listing: req.params.id });
      await Listing.deleteOne({ _id: req.params.id });
      req.flash("success", { msg: "Listing successfully deleted!"});
      res.redirect('/profile');
    } catch (err) {
      console.log(err);
      res.redirect('/profile');
    }
  },
};
