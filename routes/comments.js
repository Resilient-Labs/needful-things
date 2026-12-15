const express = require('express');
const router = express.Router({ mergeParams: true });
const commentsController = require('../controllers/comments');
const { ensureAuth } = require('../middleware/auth');

//Comment Routes

router.post('/comments', ensureAuth, commentsController.createComment);

router.post(
  '/comments/:commentId/replies',
  ensureAuth,
  commentsController.createCommentReply,
);

router.delete(
  '/comments/:commentId',
  ensureAuth,
  commentsController.deleteComment,
);

module.exports = router;
