import { Ticket } from '../models/Ticket.js';
import { Project } from '../models/Project.js';
import { Comment } from '../models/Comment.js';
import { isDbConnected } from '../config/db.js';
import { inMemoryStore } from '../config/inMemoryStore.js';

// @desc    Get all tickets with filters & search
// @route   GET /api/tickets
// @access  Private
export const getTickets = async (req, res, next) => {
  try {
    const { projectId, status, priority, assignee, search, type } = req.query;

    if (!isDbConnected()) {
      const tickets = inMemoryStore.getTickets({ projectId, status, priority, assignee, search, type });
      return res.status(200).json({
        success: true,
        count: tickets.length,
        tickets,
      });
    }

    let filter = {};
    if (projectId) filter.project = projectId;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (type) filter.type = type;
    if (assignee) filter.assignee = assignee === 'unassigned' ? null : assignee;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { key: { $regex: search, $options: 'i' } },
      ];
    }

    const tickets = await Ticket.find(filter)
      .populate('assignee', 'name email role')
      .populate('reporter', 'name email role')
      .populate('project', 'title key')
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single ticket by ID
// @route   GET /api/tickets/:id
// @access  Private
export const getTicketById = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      const ticket = inMemoryStore.getTicketById(req.params.id);
      if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
      return res.status(200).json({ success: true, ticket });
    }

    const ticket = await Ticket.findById(req.params.id)
      .populate('assignee', 'name email role')
      .populate('reporter', 'name email role')
      .populate('project', 'title key owner');

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    const comments = await Comment.find({ ticket: ticket._id })
      .populate('author', 'name email role')
      .sort('createdAt');

    res.status(200).json({
      success: true,
      ticket: {
        ...ticket.toObject(),
        comments,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private
export const createTicket = async (req, res, next) => {
  try {
    const {
      title,
      description,
      type = 'bug',
      priority = 'medium',
      status = 'todo',
      projectId,
      assignee,
      tags,
    } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({
        success: false,
        message: 'Title and projectId are required',
      });
    }

    if (!isDbConnected()) {
      const ticket = inMemoryStore.createTicket(
        { title, description, type, priority, status, projectId, assignee, tags },
        req.user
      );
      return res.status(201).json({
        success: true,
        ticket,
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const ticketCount = await Ticket.countDocuments({ project: projectId });
    const key = `${project.key}-${ticketCount + 1}`;

    const highestOrderTicket = await Ticket.findOne({
      project: projectId,
      status,
    }).sort('-order');
    const order = highestOrderTicket ? highestOrderTicket.order + 1 : 0;

    const ticket = await Ticket.create({
      key,
      title,
      description: description || '',
      type,
      priority,
      status,
      project: projectId,
      assignee: assignee || null,
      reporter: req.user._id,
      order,
      tags: Array.isArray(tags) ? tags : [],
    });

    const populatedTicket = await Ticket.findById(ticket._id)
      .populate('assignee', 'name email role')
      .populate('reporter', 'name email role')
      .populate('project', 'title key');

    res.status(201).json({
      success: true,
      ticket: populatedTicket,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update ticket details
// @route   PUT /api/tickets/:id
// @access  Private
export const updateTicket = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      const ticket = inMemoryStore.updateTicket(req.params.id, req.body);
      if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
      return res.status(200).json({ success: true, ticket });
    }

    const {
      title,
      description,
      type,
      priority,
      status,
      assignee,
      tags,
      order,
    } = req.body;

    let ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    if (title !== undefined) ticket.title = title;
    if (description !== undefined) ticket.description = description;
    if (type !== undefined) ticket.type = type;
    if (priority !== undefined) ticket.priority = priority;
    if (status !== undefined) ticket.status = status;
    if (assignee !== undefined) ticket.assignee = assignee || null;
    if (tags !== undefined) ticket.tags = tags;
    if (order !== undefined) ticket.order = order;

    await ticket.save();

    const updated = await Ticket.findById(ticket._id)
      .populate('assignee', 'name email role')
      .populate('reporter', 'name email role')
      .populate('project', 'title key');

    res.status(200).json({
      success: true,
      ticket: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update ticket status & order (for drag-and-drop Kanban)
// @route   PATCH /api/tickets/:id/status
// @access  Private
export const updateTicketStatus = async (req, res, next) => {
  try {
    const { status, order } = req.body;

    if (!status || !['todo', 'in_progress', 'done'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be todo, in_progress, or done',
      });
    }

    if (!isDbConnected()) {
      const ticket = inMemoryStore.updateTicketStatus(req.params.id, status, order);
      if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
      return res.status(200).json({ success: true, ticket });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    ticket.status = status;
    if (order !== undefined) ticket.order = order;

    await ticket.save();

    const updated = await Ticket.findById(ticket._id)
      .populate('assignee', 'name email role')
      .populate('reporter', 'name email role')
      .populate('project', 'title key');

    res.status(200).json({
      success: true,
      ticket: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete ticket
// @route   DELETE /api/tickets/:id
// @access  Private
export const deleteTicket = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      inMemoryStore.deleteTicket(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Ticket deleted successfully',
      });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    await Comment.deleteMany({ ticket: ticket._id });
    await ticket.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Ticket deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
