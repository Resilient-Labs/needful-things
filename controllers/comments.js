const Comment = require('../models/Comment');
const Listing = require('../models/Listing');

module.exports = {
  //CONTROLLER LOGIC FOR RETRIEVING ALL COMMENTS RELATED TO A POST
  getComments: async (req, res) => {
    try {
      const listingId = req.params.id;
      const listing = await Listing.findById(listingId).lean();

      //CHECK THAT LISTING EXISTS
      if (!listing) {
        return res.status(404).send('Listing not found.');
      }

      //GRAB ALL REGULAR COMMENTS
      const comments = await Comment.find({ listing: listingId, parent: null })
        .populate('user', 'userName')
        .lean();

      //GRAB THE SINGULAR REPLY COMMENT
      const reply = await Comment.findOne({
        listing: listingId,
        parent: { $ne: null },
      })
        .populate('user', 'userName')
        .lean();

      //RENDER THE LISTING PAGE PASSING THRU ALL DATA RELATED TO THE LISTING, ITS COMMENTS AND POTENTIAL REPLY
      res.render('listing.ejs', { listing, comments, reply });
    } catch (err) {
      console.log(err);
      res.status(500).send('Issue with loading comments.');
    }
  },
  //CONTROLLER LOGIC FOR CREATING A NEW COMMENT
  createComment: async (req, res) => {
    try {
      //FROM THE COMMENT SUBMISSION, PASS THRU ALL INFORMATION RELATING THE COMMENT CONTENT, THE ASSOCIATED LISTING,
      //THE COMMENTING USER
      await Comment.create({
        comment: req.body.comment,
        listing: req.params.id,
        user: req.user.id,
      });
      console.log('Comment has been added to listing!');
      //RETURN TO THE ASSOCIATED LISTING PAGE ONCE COMMENT IS POSTED
      res.redirect(`/listings/${req.params.id}`);
    } catch (err) {
      console.log(err);
      res.redirect(`/listings/${req.params.id}`);
    }
  },
  //CONTROLLER LOGIC FOR CREATING A REPLY TO A COMMENT
  createCommentReply: async (req, res) => {
    try {
      //LOGIC FOR GRABBING COMMENT BEING REPLIED TO FIRST
      const parent = await Comment.findOne({
        _id: req.params.commentId,
        listing: req.params.id,
      });
      if (!parent) {
        return res.status(404).send('Comment not found.');
      }

      //CHECKS IF COMMENT IS ALREADY A REPLY, BLOCKS FURTHER REPLIES
      if (parent.parent) {
        return res.status(400).send('You cannot reply to a reply.');
      }

      //RULE TO ENSURE THAT THE ENTIRE LISTING CAN ONLY HOLD ONE REPLY
      const replyExist = await Comment.findOne({
        listing: req.params.id,
        parent: { $ne: null },
      });
      if (replyExist) {
        return res.status(400).send('This listing already has a reply!');
      }

      /*FROM REPLY SUBMISSION, PASS THRU ALL DATA RELATING TO THE COMMENT CONTENT, THE ASSOCIATED LISTING, 
      THE COMMENTING USER, AND THE ORIGINAL COMMENT THE REPLY IS IN RESPONDING TO*/
      await Comment.create({
        comment: req.body.comment,
        listing: req.params.id,
        user: req.user.id,
        parent: req.params.commentId,
      });
      console.log('Reply has been added to this comment!');
      res.redirect(`/listings/${req.params.id}`);
    } catch (err) {
      console.log(err);
      res.redirect(`/listings/${req.params.id}`);
    }
  },
  //CONTROLLER LOGIC FOR DELETING A COMMENT AND ANY REPLY ATTACHED TO IT
  deleteComment: async (req, res) => {
    //RETRIEVE THE LISTING ID AND COMMENT ID FUNCTIONAL SCOPE REFERENCE
    const listingId = req.params.id;
    const { commentId } = req.params;

    try {
      const comment = await Comment.findById(commentId);

      if (!comment || comment.user.toString() !== req.user.id) {
        return res.redirect(`/listings/${listingId}`);
      }

      /* DELETE ANY REPLIES FIRST */
      await Comment.deleteMany({ parent: comment._id });
      /* DELETE THE ORIGINAL COMMENT LAST */
      await Comment.deleteOne({ _id: comment._id });
      res.redirect(`/listings/${listingId}`);
    } catch (err) {
      console.log(err);
      res.redirect(`/listings/${listingId}`);
    }
  },
};
