import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Project } from '../models/Project.js';
import { Ticket } from '../models/Ticket.js';
import { Comment } from '../models/Comment.js';

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bugtracker';

const seedDatabase = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB for seeding...');

    // Clear old test data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Ticket.deleteMany({});
    await Comment.deleteMany({});
    console.log('Cleared existing data.');

    // 1. Create Users
    const admin = await User.create({
      name: 'John Doe',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });

    const manager = await User.create({
      name: 'Sarah Connor',
      email: 'sarah@example.com',
      password: 'password123',
      role: 'manager',
    });

    const dev = await User.create({
      name: 'Alex Rivera',
      email: 'alex@example.com',
      password: 'password123',
      role: 'developer',
    });

    console.log('Created Users: John Doe (admin), Sarah Connor (manager), Alex Rivera (dev)');

    // 2. Create Projects
    const project1 = await Project.create({
      title: 'Cloud Dashboard Redesign',
      key: 'CDR',
      description: 'Modernizing the enterprise cloud analytics portal and navigation.',
      owner: admin._id,
      members: [
        { user: admin._id, role: 'owner' },
        { user: manager._id, role: 'admin' },
        { user: dev._id, role: 'member' },
      ],
    });

    const project2 = await Project.create({
      title: 'Mobile App v2.0',
      key: 'MOB',
      description: 'iOS and Android client rollout for real-time task management.',
      owner: manager._id,
      members: [
        { user: manager._id, role: 'owner' },
        { user: dev._id, role: 'member' },
      ],
    });

    console.log('Created Projects: CDR and MOB');

    // 3. Create Tickets for Project 1
    const ticketsData = [
      {
        key: 'CDR-1',
        title: 'Fix memory leak on analytics chart unmount',
        description: 'Component event listeners in Recharts wrapper retain DOM nodes causing 80MB leak after navigating 5 times.',
        type: 'bug',
        priority: 'urgent',
        status: 'todo',
        project: project1._id,
        assignee: dev._id,
        reporter: manager._id,
        order: 0,
        tags: ['Frontend', 'Performance'],
      },
      {
        key: 'CDR-2',
        title: 'Implement Dark Mode theme toggle with system preference sync',
        description: 'Add Tailwind dark variant classes and localStorage persistence for user preference.',
        type: 'feature',
        priority: 'medium',
        status: 'todo',
        project: project1._id,
        assignee: admin._id,
        reporter: admin._id,
        order: 1,
        tags: ['UI/UX', 'Tailwind'],
      },
      {
        key: 'CDR-3',
        title: 'Refactor JWT authentication middleware to support token refresh',
        description: 'Current access token expiration causes unexpected logouts during active sessions. Add refresh token cookie.',
        type: 'task',
        priority: 'high',
        status: 'in_progress',
        project: project1._id,
        assignee: dev._id,
        reporter: admin._id,
        order: 0,
        tags: ['Backend', 'Security'],
      },
      {
        key: 'CDR-4',
        title: 'Broken avatar display when user profile has no Gravatar link',
        description: 'Displays broken image placeholder icon instead of fallback initials avatar.',
        type: 'bug',
        priority: 'low',
        status: 'in_progress',
        project: project1._id,
        assignee: manager._id,
        reporter: dev._id,
        order: 1,
        tags: ['Bug', 'UI'],
      },
      {
        key: 'CDR-5',
        title: 'Setup automated CI/CD pipeline on GitHub Actions',
        description: 'Lint checks, build verification, and deployment to staging server on main branch push.',
        type: 'task',
        priority: 'medium',
        status: 'done',
        project: project1._id,
        assignee: admin._id,
        reporter: admin._id,
        order: 0,
        tags: ['DevOps'],
      },
      {
        key: 'CDR-6',
        title: 'Database connection retry policy with exponential backoff',
        description: 'Handle transient network drops gracefully without crashing Express server process.',
        type: 'improvement',
        priority: 'high',
        status: 'done',
        project: project1._id,
        assignee: dev._id,
        reporter: manager._id,
        order: 1,
        tags: ['Backend', 'Database'],
      },
    ];

    const createdTickets = await Ticket.insertMany(ticketsData);
    console.log(`Created ${createdTickets.length} tickets for project CDR.`);

    // 4. Create Sample Comments
    await Comment.create({
      ticket: createdTickets[0]._id,
      author: dev._id,
      content: 'I profiled this in Chrome DevTools. It looks like the ResizeObserver instance is not being disconnected in the cleanup effect.',
    });

    await Comment.create({
      ticket: createdTickets[0]._id,
      author: manager._id,
      content: 'Great catch Alex! Let us get this patched before the sprint release tomorrow.',
    });

    await Comment.create({
      ticket: createdTickets[2]._id,
      author: admin._id,
      content: 'Make sure the refresh token endpoint uses httpOnly and sameSite=strict cookies.',
    });

    console.log('Created sample comments.');
    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();

