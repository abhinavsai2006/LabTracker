import { Project } from '../models/Project.js';
import { Ticket } from '../models/Ticket.js';

// @desc    Get all projects for current user
// @route   GET /api/projects
// @access  Private
export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user._id }, { 'members.user': req.user._id }],
    })
      .populate('owner', 'name email role')
      .populate('members.user', 'name email role')
      .sort('-createdAt');

    // Attach ticket statistics to each project
    const projectsWithStats = await Promise.all(
      projects.map(async (project) => {
        const totalTickets = await Ticket.countDocuments({ project: project._id });
        const openTickets = await Ticket.countDocuments({
          project: project._id,
          status: { $in: ['todo', 'in_progress'] },
        });
        const doneTickets = await Ticket.countDocuments({
          project: project._id,
          status: 'done',
        });
        return {
          ...project.toObject(),
          stats: { totalTickets, openTickets, doneTickets },
        };
      })
    );

    res.status(200).json({
      success: true,
      count: projectsWithStats.length,
      projects: projectsWithStats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Private
export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email role')
      .populate('members.user', 'name email role');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    const totalTickets = await Ticket.countDocuments({ project: project._id });
    const todoTickets = await Ticket.countDocuments({ project: project._id, status: 'todo' });
    const inProgressTickets = await Ticket.countDocuments({ project: project._id, status: 'in_progress' });
    const doneTickets = await Ticket.countDocuments({ project: project._id, status: 'done' });

    res.status(200).json({
      success: true,
      project: {
        ...project.toObject(),
        stats: { totalTickets, todoTickets, inProgressTickets, doneTickets },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private
export const createProject = async (req, res, next) => {
  try {
    const { title, key, description } = req.body;

    if (!title || !key) {
      return res.status(400).json({
        success: false,
        message: 'Title and project key are required',
      });
    }

    const formattedKey = key.trim().toUpperCase();

    const existingProject = await Project.findOne({ key: formattedKey });
    if (existingProject) {
      return res.status(400).json({
        success: false,
        message: `Project with key '${formattedKey}' already exists. Please choose a different key.`,
      });
    }

    const project = await Project.create({
      title,
      key: formattedKey,
      description,
      owner: req.user._id,
      members: [{ user: req.user._id, role: 'owner' }],
    });

    const populatedProject = await Project.findById(project._id)
      .populate('owner', 'name email role')
      .populate('members.user', 'name email role');

    res.status(201).json({
      success: true,
      project: {
        ...populatedProject.toObject(),
        stats: { totalTickets: 0, openTickets: 0, doneTickets: 0 },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
export const updateProject = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    let project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Check ownership or admin
    if (project.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only the project owner or system admin can update this project',
      });
    }

    project.title = title || project.title;
    if (description !== undefined) project.description = description;

    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate('owner', 'name email role')
      .populate('members.user', 'name email role');

    res.status(200).json({
      success: true,
      project: updatedProject,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (project.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only the project owner or system admin can delete this project',
      });
    }

    // Delete all tickets and comments for this project
    await Ticket.deleteMany({ project: project._id });
    await project.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Project and all associated tickets deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add member to project
// @route   POST /api/projects/:id/members
// @access  Private
export const addMember = async (req, res, next) => {
  try {
    const { userId, role = 'member' } = req.body;

    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Check if already a member
    const isMember = project.members.some(
      (m) => m.user.toString() === userId.toString()
    );

    if (isMember) {
      return res.status(400).json({
        success: false,
        message: 'User is already a member of this project',
      });
    }

    project.members.push({ user: userId, role });
    await project.save();

    const updated = await Project.findById(project._id)
      .populate('owner', 'name email role')
      .populate('members.user', 'name email role');

    res.status(200).json({
      success: true,
      project: updated,
    });
  } catch (error) {
    next(error);
  }
};
