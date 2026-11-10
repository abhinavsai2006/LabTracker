import { Comment } from '../models/Comment.js';
import { Ticket } from '../models/Ticket.js';
import { isDbConnected } from '../config/db.js';
import { inMemoryStore } from '../config/inMemoryStore.js';

// @desc    Get comments for a ticket
// @route   GET /api/tickets/:ticketId/comments
// @access  Private
export const getComments = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      const comments = inMemoryStore.getComments(req.params.ticketId);
      return res.status(200).json({
        success: true,
        count: comments.length,
        comments,
      });
    }

    const comments = await Comment.find({ ticket: req.params.ticketId })
      .populate('author', 'name email role')
      .sort('createdAt');

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to ticket
// @route   POST /api/tickets/:ticketId/comments
// @access  Private
export const createComment = async (req, res, next) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Comment content cannot be empty',
      });
    }

    if (!isDbConnected()) {
      const comment = inMemoryStore.createComment(req.params.ticketId, content.trim(), req.user);
      return res.status(201).json({
        success: true,
        comment,
      });
    }

    const ticket = await Ticket.findById(req.params.ticketId);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    const comment = await Comment.create({
      ticket: ticket._id,
      author: req.user._id,
      content: content.trim(),
    });

    const populatedComment = await Comment.findById(comment._id).populate(
      'author',
      'name email role'
    );

    res.status(201).json({
      success: true,
      comment: populatedComment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete comment
// @route   DELETE /api/tickets/:ticketId/comments/:commentId
// @access  Private
export const deleteComment = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      inMemoryStore.deleteComment(req.params.commentId);
      return res.status(200).json({
        success: true,
        message: 'Comment deleted successfully',
      });
    }

    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }

    if (
      comment.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own comments',
      });
    }

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
