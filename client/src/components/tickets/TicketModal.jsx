import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { PriorityBadge, TypeBadge, StatusBadge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import { CommentsSection } from './CommentsSection';
import { useProject } from '../../context/ProjectContext';
import { Trash2, Check, Clock, UserCheck } from 'lucide-react';

export const TicketModal = ({ ticket, isOpen, onClose }) => {
  const { users, updateTicket, deleteTicket } = useProject();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    type: 'bug',
    assignee: '',
  });
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title || '',
        description: ticket.description || '',
        status: ticket.status || 'todo',
        priority: ticket.priority || 'medium',
        type: ticket.type || 'bug',
        assignee: ticket.assignee?._id || '',
      });
      setSaveSuccess(false);
    }
  }, [ticket]);

  if (!ticket) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateTicket(ticket._id, {
        ...formData,
        assignee: formData.assignee || null,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (err) {
      console.error('Failed to update ticket:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${ticket.key}?`)) {
      await deleteTicket(ticket._id);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2.5">
          <TypeBadge type={formData.type} showLabel={false} />
          <span className="font-mono text-sm font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
            {ticket.key}
          </span>
        </div>
      }
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Title Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Summary / Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full text-base font-semibold px-3 py-1.5 text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>

        {/* Metadata Controls (Status, Priority, Assignee, Type) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full text-xs py-1 px-2 rounded border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:border-brand-500"
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
              Priority
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full text-xs py-1 px-2 rounded border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:border-brand-500"
            >
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
              Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full text-xs py-1 px-2 rounded border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:border-brand-500"
            >
              <option value="bug">Bug</option>
              <option value="feature">Feature</option>
              <option value="task">Task</option>
              <option value="improvement">Improvement</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
              Assignee
            </label>
            <select
              name="assignee"
              value={formData.assignee}
              onChange={handleChange}
              className="w-full text-xs py-1 px-2 rounded border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:border-brand-500"
            >
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Description
          </label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add a more detailed description..."
            className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none"
          />
        </div>

        {/* Reporter Info */}
        <div className="flex items-center justify-between text-xs text-slate-400 py-1">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>
              Created on {new Date(ticket.createdAt).toLocaleDateString()} by{' '}
              <strong className="text-slate-600 font-medium">
                {ticket.reporter?.name || 'Team member'}
              </strong>
            </span>
          </div>
          {ticket.tags && ticket.tags.length > 0 && (
            <div className="flex items-center gap-1">
              {ticket.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Save button & Delete action */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Ticket
          </button>

          <div className="flex items-center gap-2">
            {saveSuccess && (
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium animate-in fade-in">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-all disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <CommentsSection ticketId={ticket._id} />
      </div>
    </Modal>
  );
};

