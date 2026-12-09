import bcrypt from 'bcryptjs';

const defaultPasswordHash = bcrypt.hashSync('password123', 10);

const adminId = '660000000000000000000001';
const managerId = '660000000000000000000002';
const devId = '660000000000000000000003';

const project1Id = '660000000000000000000010';
const project2Id = '660000000000000000000020';

const ticket1Id = '660000000000000000000101';
const ticket2Id = '660000000000000000000102';
const ticket3Id = '660000000000000000000103';
const ticket4Id = '660000000000000000000104';
const ticket5Id = '660000000000000000000105';
const ticket6Id = '660000000000000000000106';

let users = [
  {
    _id: adminId,
    name: 'John Doe',
    email: 'admin@example.com',
    password: defaultPasswordHash,
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    _id: managerId,
    name: 'Sarah Connor',
    email: 'sarah@example.com',
    password: defaultPasswordHash,
    role: 'manager',
    createdAt: new Date().toISOString(),
  },
  {
    _id: devId,
    name: 'Alex Rivera',
    email: 'alex@example.com',
    password: defaultPasswordHash,
    role: 'developer',
    createdAt: new Date().toISOString(),
  },
];

let projects = [
  {
    _id: project1Id,
    title: 'Cloud Dashboard Redesign',
    key: 'CDR',
    description: 'Modernizing the enterprise cloud analytics portal and navigation.',
    owner: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    members: [
      { user: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' }, role: 'owner' },
      { user: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' }, role: 'admin' },
      { user: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' }, role: 'member' },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    _id: project2Id,
    title: 'Mobile App v2.0',
    key: 'MOB',
    description: 'iOS and Android client rollout for real-time task management.',
    owner: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' },
    members: [
      { user: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' }, role: 'owner' },
      { user: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' }, role: 'member' },
    ],
    createdAt: new Date().toISOString(),
  },
];

let tickets = [
  {
    _id: ticket1Id,
    key: 'CDR-1',
    title: 'Fix memory leak on analytics chart unmount',
    description: 'Component event listeners in Recharts wrapper retain DOM nodes causing 80MB leak after navigating 5 times.',
    type: 'bug',
    priority: 'urgent',
    status: 'todo',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' },
    reporter: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' },
    order: 0,
    tags: ['Frontend', 'Performance'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    _id: ticket2Id,
    key: 'CDR-2',
    title: 'Implement Dark Mode theme toggle with system preference sync',
    description: 'Add Tailwind dark variant classes and localStorage persistence for user preference.',
    type: 'feature',
    priority: 'medium',
    status: 'todo',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    reporter: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    order: 1,
    tags: ['UI/UX', 'Tailwind'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
  {
    _id: ticket3Id,
    key: 'CDR-3',
    title: 'Refactor JWT authentication middleware to support token refresh',
    description: 'Current access token expiration causes unexpected logouts during active sessions. Add refresh token cookie.',
    type: 'task',
    priority: 'high',
    status: 'in_progress',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' },
    reporter: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    order: 0,
    tags: ['Backend', 'Security'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    _id: ticket4Id,
    key: 'CDR-4',
    title: 'Broken avatar display when user profile has no Gravatar link',
    description: 'Displays broken image placeholder icon instead of fallback initials avatar.',
    type: 'bug',
    priority: 'low',
    status: 'in_progress',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' },
    reporter: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' },
    order: 1,
    tags: ['Bug', 'UI'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
  },
  {
    _id: ticket5Id,
    key: 'CDR-5',
    title: 'Setup automated CI/CD pipeline on GitHub Actions',
    description: 'Lint checks, build verification, and deployment to staging server on main branch push.',
    type: 'task',
    priority: 'medium',
    status: 'done',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    reporter: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    order: 0,
    tags: ['DevOps'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    _id: ticket6Id,
    key: 'CDR-6',
    title: 'Database connection retry policy with exponential backoff',
    description: 'Handle transient network drops gracefully without crashing Express server process.',
    type: 'improvement',
    priority: 'high',
    status: 'done',
    project: { _id: project1Id, title: 'Cloud Dashboard Redesign', key: 'CDR' },
    assignee: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' },
    reporter: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' },
    order: 1,
    tags: ['Backend', 'Database'],
    attachments: [],
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
];

let comments = [
  {
    _id: '660000000000000000000201',
    ticket: ticket1Id,
    author: { _id: devId, name: 'Alex Rivera', email: 'alex@example.com', role: 'developer' },
    content: 'I profiled this in Chrome DevTools. It looks like the ResizeObserver instance is not being disconnected in the cleanup effect.',
    createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
  },
  {
    _id: '660000000000000000000202',
    ticket: ticket1Id,
    author: { _id: managerId, name: 'Sarah Connor', email: 'sarah@example.com', role: 'manager' },
    content: 'Great catch Alex! Let us get this patched before the sprint release tomorrow.',
    createdAt: new Date(Date.now() - 3600000 * 16).toISOString(),
  },
  {
    _id: '660000000000000000000203',
    ticket: ticket3Id,
    author: { _id: adminId, name: 'John Doe', email: 'admin@example.com', role: 'admin' },
    content: 'Make sure the refresh token endpoint uses httpOnly and sameSite=strict cookies.',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
];

export const inMemoryStore = {
  // Users
  getUsers: (search) => {
    let result = users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
    }));
    if (search) {
      const s = search.toLowerCase();
      result = result.filter((u) => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
    }
    return result;
  },
  findUserByEmail: (email) => users.find((u) => u.email.toLowerCase() === email.toLowerCase()),
  findUserById: (id) => users.find((u) => u._id.toString() === id.toString()),
  createUser: (user) => {
    const newUser = {
      _id: 'user_' + Date.now(),
      name: user.name,
      email: user.email.toLowerCase(),
      password: bcrypt.hashSync(user.password, 10),
      role: user.role || 'developer',
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return newUser;
  },

  // Projects
  getProjects: (userId) => {
    return projects.map((p) => {
      const totalTickets = tickets.filter((t) => t.project._id.toString() === p._id.toString()).length;
      const openTickets = tickets.filter(
        (t) => t.project._id.toString() === p._id.toString() && (t.status === 'todo' || t.status === 'in_progress')
      ).length;
      const doneTickets = tickets.filter(
        (t) => t.project._id.toString() === p._id.toString() && t.status === 'done'
      ).length;

      return {
        ...p,
        stats: { totalTickets, openTickets, doneTickets },
      };
    });
  },
  getProjectById: (id) => {
    const project = projects.find((p) => p._id.toString() === id.toString());
    if (!project) return null;
    const projTickets = tickets.filter((t) => t.project._id.toString() === id.toString());
    return {
      ...project,
      stats: {
        totalTickets: projTickets.length,
        todoTickets: projTickets.filter((t) => t.status === 'todo').length,
        inProgressTickets: projTickets.filter((t) => t.status === 'in_progress').length,
        doneTickets: projTickets.filter((t) => t.status === 'done').length,
      },
    };
  },
  createProject: (data, owner) => {
    const newProject = {
      _id: 'proj_' + Date.now(),
      title: data.title,
      key: data.key.toUpperCase(),
      description: data.description || '',
      owner: { _id: owner._id, name: owner.name, email: owner.email, role: owner.role },
      members: [{ user: { _id: owner._id, name: owner.name, email: owner.email, role: owner.role }, role: 'owner' }],
      createdAt: new Date().toISOString(),
      stats: { totalTickets: 0, openTickets: 0, doneTickets: 0 },
    };
    projects.unshift(newProject);
    return newProject;
  },
  deleteProject: (id) => {
    projects = projects.filter((p) => p._id.toString() !== id.toString());
    tickets = tickets.filter((t) => t.project._id.toString() !== id.toString());
  },
  addProjectMember: (projectId, user, role = 'member') => {
    const project = projects.find((p) => p._id.toString() === projectId.toString());
    if (!project) return null;
    project.members.push({ user: { _id: user._id, name: user.name, email: user.email, role: user.role }, role });
    return project;
  },

  // Tickets
  getTickets: (query = {}) => {
    let result = [...tickets];

    if (query.projectId) {
      result = result.filter((t) => t.project._id.toString() === query.projectId.toString());
    }
    if (query.status) {
      result = result.filter((t) => t.status === query.status);
    }
    if (query.priority) {
      result = result.filter((t) => t.priority === query.priority);
    }
    if (query.type) {
      result = result.filter((t) => t.type === query.type);
    }
    if (query.assignee) {
      if (query.assignee === 'unassigned') {
        result = result.filter((t) => !t.assignee);
      } else {
        result = result.filter((t) => t.assignee && t.assignee._id.toString() === query.assignee.toString());
      }
    }
    if (query.search) {
      const s = query.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(s) ||
          t.key.toLowerCase().includes(s) ||
          (t.description && t.description.toLowerCase().includes(s))
      );
    }

    return result.sort((a, b) => a.order - b.order);
  },
  getTicketById: (id) => {
    const ticket = tickets.find((t) => t._id.toString() === id.toString());
    if (!ticket) return null;
    const ticketComments = comments.filter((c) => c.ticket.toString() === id.toString());
    return {
      ...ticket,
      comments: ticketComments,
    };
  },
  createTicket: (data, reporter) => {
    const project = projects.find((p) => p._id.toString() === data.projectId.toString());
    const projTickets = tickets.filter((t) => t.project._id.toString() === data.projectId.toString());
    const count = projTickets.length + 1;
    const key = `${project?.key || 'PROJ'}-${count}`;

    let assigneeUser = null;
    if (data.assignee) {
      assigneeUser = users.find((u) => u._id.toString() === data.assignee.toString());
    }

    const newTicket = {
      _id: 'ticket_' + Date.now(),
      key,
      title: data.title,
      description: data.description || '',
      type: data.type || 'bug',
      priority: data.priority || 'medium',
      status: data.status || 'todo',
      project: { _id: project._id, title: project.title, key: project.key },
      assignee: assigneeUser ? { _id: assigneeUser._id, name: assigneeUser.name, email: assigneeUser.email, role: assigneeUser.role } : null,
      reporter: { _id: reporter._id, name: reporter.name, email: reporter.email, role: reporter.role },
      order: projTickets.length,
      tags: data.tags || [],
      attachments: [],
      createdAt: new Date().toISOString(),
    };

    tickets.unshift(newTicket);
    return newTicket;
  },
  updateTicket: (id, updates) => {
    const ticket = tickets.find((t) => t._id.toString() === id.toString());
    if (!ticket) return null;

    if (updates.title !== undefined) ticket.title = updates.title;
    if (updates.description !== undefined) ticket.description = updates.description;
    if (updates.type !== undefined) ticket.type = updates.type;
    if (updates.priority !== undefined) ticket.priority = updates.priority;
    if (updates.status !== undefined) ticket.status = updates.status;
    if (updates.tags !== undefined) ticket.tags = updates.tags;
    if (updates.order !== undefined) ticket.order = updates.order;

    if (updates.assignee !== undefined) {
      if (!updates.assignee) {
        ticket.assignee = null;
      } else {
        const u = users.find((usr) => usr._id.toString() === updates.assignee.toString());
        ticket.assignee = u ? { _id: u._id, name: u.name, email: u.email, role: u.role } : null;
      }
    }

    return ticket;
  },
  updateTicketStatus: (id, status, order) => {
    const ticket = tickets.find((t) => t._id.toString() === id.toString());
    if (!ticket) return null;
    ticket.status = status;
    if (order !== undefined) ticket.order = order;
    return ticket;
  },
  deleteTicket: (id) => {
    tickets = tickets.filter((t) => t._id.toString() !== id.toString());
    comments = comments.filter((c) => c.ticket.toString() !== id.toString());
  },

  // Comments
  getComments: (ticketId) => {
    return comments.filter((c) => c.ticket.toString() === ticketId.toString());
  },
  createComment: (ticketId, content, author) => {
    const newComment = {
      _id: 'comment_' + Date.now(),
      ticket: ticketId,
      content,
      author: { _id: author._id, name: author.name, email: author.email, role: author.role },
      createdAt: new Date().toISOString(),
    };
    comments.push(newComment);
    return newComment;
  },
  deleteComment: (commentId) => {
    comments = comments.filter((c) => c._id.toString() !== commentId.toString());
  },
};

