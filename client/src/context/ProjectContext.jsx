import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';
import { useAuth } from './AuthContext';

const ProjectContext = createContext(null);

export const ProjectProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingTickets, setLoadingTickets] = useState(false);

  // Filters for board & issues page
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    type: '',
    assignee: '',
  });

  // Fetch available users (team members for assigning)
  const fetchUsers = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await api.get('/users');
      if (data.success) {
        setUsers(data.users || []);
      }
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  }, [isAuthenticated]);

  // Fetch projects list
  const fetchProjects = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingProjects(true);
    try {
      const data = await api.get('/projects');
      if (data.success && data.projects) {
        setProjects(data.projects);
        // Set default active project if none or if current active is deleted
        if (!activeProject && data.projects.length > 0) {
          setActiveProject(data.projects[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setLoadingProjects(false);
    }
  }, [isAuthenticated, activeProject]);

  // Fetch tickets for active project
  const fetchTickets = useCallback(async () => {
    if (!isAuthenticated || !activeProject) {
      setTickets([]);
      return;
    }
    setLoadingTickets(true);
    try {
      const queryParams = new URLSearchParams();
      queryParams.append('projectId', activeProject._id);

      if (filters.status) queryParams.append('status', filters.status);
      if (filters.priority) queryParams.append('priority', filters.priority);
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.assignee) queryParams.append('assignee', filters.assignee);
      if (filters.search) queryParams.append('search', filters.search);

      const data = await api.get(`/tickets?${queryParams.toString()}`);
      if (data.success) {
        setTickets(data.tickets || []);
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
    } finally {
      setLoadingTickets(false);
    }
  }, [isAuthenticated, activeProject, filters]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProjects();
      fetchUsers();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (activeProject) {
      fetchTickets();
    }
  }, [activeProject, filters, fetchTickets]);

  // Create Project
  const createProject = async (projectData) => {
    const data = await api.post('/projects', projectData);
    if (data.success && data.project) {
      setProjects((prev) => [data.project, ...prev]);
      setActiveProject(data.project);
      return data.project;
    }
  };

  // Delete Project
  const deleteProject = async (projectId) => {
    const data = await api.delete(`/projects/${projectId}`);
    if (data.success) {
      const remaining = projects.filter((p) => p._id !== projectId);
      setProjects(remaining);
      if (activeProject?._id === projectId) {
        setActiveProject(remaining[0] || null);
      }
    }
  };

  // Create Ticket
  const createTicket = async (ticketData) => {
    const payload = {
      ...ticketData,
      projectId: activeProject._id,
    };
    const data = await api.post('/tickets', payload);
    if (data.success && data.ticket) {
      setTickets((prev) => [data.ticket, ...prev]);
      return data.ticket;
    }
  };

  // Update Ticket details
  const updateTicket = async (ticketId, updates) => {
    const data = await api.put(`/tickets/${ticketId}`, updates);
    if (data.success && data.ticket) {
      setTickets((prev) =>
        prev.map((t) => (t._id === ticketId ? data.ticket : t))
      );
      return data.ticket;
    }
  };

  // Optimistic Kanban drag and drop status update
  const moveTicketStatus = async (ticketId, newStatus) => {
    // 1. Optimistic local update
    const previousTickets = [...tickets];
    setTickets((prev) =>
      prev.map((t) => (t._id === ticketId ? { ...t, status: newStatus } : t))
    );

    try {
      const data = await api.patch(`/tickets/${ticketId}/status`, { status: newStatus });
      if (data.success && data.ticket) {
        setTickets((prev) =>
          prev.map((t) => (t._id === ticketId ? data.ticket : t))
        );
      }
    } catch (err) {
      console.error('Failed to update ticket status:', err);
      // Rollback on failure
      setTickets(previousTickets);
    }
  };

  // Delete Ticket
  const deleteTicket = async (ticketId) => {
    const data = await api.delete(`/tickets/${ticketId}`);
    if (data.success) {
      setTickets((prev) => prev.filter((t) => t._id !== ticketId));
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        activeProject,
        setActiveProject,
        tickets,
        users,
        loadingProjects,
        loadingTickets,
        filters,
        setFilters,
        fetchProjects,
        fetchTickets,
        fetchUsers,
        createProject,
        deleteProject,
        createTicket,
        updateTicket,
        moveTicketStatus,
        deleteTicket,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

