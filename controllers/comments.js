const Comment = require('../models/Comment');

module.exports = {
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
        return res.redirect(`/listings/${req.params.id}`);
      }

      //CHECKS IF COMMENT IS ALREADY A REPLY, BLOCKS FURTHER REPLIES
      if (parent.parent) {
        return res.redirect(`/listings/${req.params.id}`);
      }

      //RULE TO ENSURE EACH COMMENT CAN ONLY HAVE ONE REPLY
      const replyExist = await Comment.findOne({
        parent: req.params.commentId,
      });
      if (replyExist) {
        return res.redirect(`/listings/${req.params.id}`);
      }

      /*FROM REPLY SUBMISSION, PASS THRU ALL DATA RELATING TO THE COMMENT CONTENT, THE ASSOCIATED LISTING, 
      THE COMMENTING USER, AND THE ORIGINAL COMMENT THE REPLY IS IN RESPONDING TO*/
      await Comment.create({
        comment: req.body.reply,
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

      /* SUCCESS MESSAGE AFTER DELETION */
      req.flash("success", { msg: "Comment successfully deleted!"})

      res.redirect(`/listings/${listingId}`);
    } catch (err) {
      console.log(err);
      req.flash("errors", "Something went wrong. Comment not deleted.")
      res.redirect(`/listings/${listingId}`);
    }
  },
};
