import express from 'express';
import {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  updateTicketStatus,
  deleteTicket,
} from '../controllers/ticketController.js';
import commentRoutes from './commentRoutes.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// Nested comments router
router.use('/:ticketId/comments', commentRoutes);

router.route('/')
  .get(getTickets)
  .post(createTicket);

router.route('/:id')
  .get(getTicketById)
  .put(updateTicket)
  .delete(deleteTicket);

router.patch('/:id/status', updateTicketStatus);

export default router;

