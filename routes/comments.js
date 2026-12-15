const express = require('express');
const router = express.Router();
const commentsController = require('../controllers/comments');
const { ensureAuth } = require('../middleware/auth');

//Comment Routes
router.get('/listings/:id', ensureAuth, commentsController.getComments);

router.post(
  '/listings/:id/comments',
  ensureAuth,
  commentsController.createComment,
);

router.post(
  '/listings/:id/:commentId/replies',
  ensureAuth,
  commentsController.createCommentReply,
);

router.delete(
  '/listings/:id/:commentId',
  ensureAuth,
  commentsController.deleteComment,
);

module.exports = router;
