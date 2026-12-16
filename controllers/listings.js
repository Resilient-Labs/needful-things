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
  getFeed: async (req, res) => {
    try {
      const listings = await Listing.find().sort({ createdAt: 'desc' }).lean();
      res.render('feed.ejs', { listings: listings });
    } catch (err) {
      console.log(err);
    }
  },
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
      await Listing.create({
        postType: req.body.postType,
        title: req.body.title,
        category: req.body.category,
        description: req.body.description,
        condition: req.body.condition || undefined,
        brand: req.body.brand,
        meetupSpot: req.body.meetupSpot,
        img: img,
        cloudinaryId: cloudinaryId,
        user: req.user.id,
      });
      console.log('listing has been added');
      res.redirect('/listings');
    } catch (err) {
      console.log(err);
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
      console.log('status updated');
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
      console.log('Deleted Listing');
      res.redirect('/profile');
    } catch (err) {
      console.log(err);
      res.redirect('/profile');
    }
  },
};
