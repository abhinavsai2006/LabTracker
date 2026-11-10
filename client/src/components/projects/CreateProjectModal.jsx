import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useProject } from '../../context/ProjectContext';

export const CreateProjectModal = ({ isOpen, onClose }) => {
  const { createProject } = useProject();

  const [formData, setFormData] = useState({
    title: '',
    key: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'title') {
      // Auto-suggest 3 letter key from title if key hasn't been manually edited much
      const words = value.trim().split(' ');
      let suggestedKey = '';
      if (words.length >= 2) {
        suggestedKey = words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
      } else if (words.length === 1 && words[0].length >= 2) {
        suggestedKey = words[0].slice(0, 3).toUpperCase();
      }
      setFormData((prev) => ({
        ...prev,
        title: value,
        key: prev.key === '' || prev.key.length <= 4 ? suggestedKey : prev.key,
      }));
    } else if (name === 'key') {
      setFormData((prev) => ({ ...prev, key: value.toUpperCase().slice(0, 6) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.key.trim()) {
      setError('Project name and key are required');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await createProject(formData);
      setFormData({ title: '', key: '', description: '' });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Project" maxWidth="max-w-lg">
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Project Name *
          </label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. NextGen Web App"
            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Project Key * (2-6 letters)
          </label>
          <input
            type="text"
            name="key"
            required
            value={formData.key}
            onChange={handleChange}
            placeholder="e.g. NGW"
            className="w-full px-3.5 py-2 text-sm uppercase font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 placeholder:text-slate-400"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Used as prefix for issue identifiers (e.g. {formData.key || 'NGW'}-101)
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Description
          </label>
          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Summary of project goals and objectives..."
            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 placeholder:text-slate-400 resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 text-sm font-medium bg-brand-500 hover:bg-brand-600 text-white rounded-lg shadow-sm transition-all disabled:opacity-50"
          >
            {submitting ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

