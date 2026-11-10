import express from 'express';
import {
  getComments,
  createComment,
  deleteComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router({ mergeParams: true });

router.use(protect);

router.route('/')
  .get(getComments)
  .post(createComment);

router.delete('/:commentId', deleteComment);

export default router;

