import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useProject } from '../../context/ProjectContext';
import { Avatar } from '../common/Avatar';
import {
  Plus,
  Search,
  FolderKanban,
  LogOut,
  ChevronDown,
  Layers,
} from 'lucide-react';

export const Navbar = ({ onOpenCreateTicket, onOpenCreateProject }) => {
  const { user, logout } = useAuth();
  const {
    projects,
    activeProject,
    setActiveProject,
    filters,
    setFilters,
  } = useProject();

  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Left: Project Selector */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all font-medium text-slate-800 text-sm shadow-sm"
          >
            <div className="w-6 h-6 rounded bg-brand-500 text-white flex items-center justify-center font-bold text-xs">
              {activeProject?.key || 'PR'}
            </div>
            <span className="max-w-[160px] truncate">
              {activeProject ? activeProject.title : 'Select Project'}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* Project dropdown menu */}
          {projectDropdownOpen && (
            <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Your Projects
              </div>
              <div className="max-h-60 overflow-y-auto">
                {projects.map((proj) => (
                  <button
                    key={proj._id}
                    onClick={() => {
                      setActiveProject(proj);
                      setProjectDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between text-sm hover:bg-slate-50 transition-colors ${
                      activeProject?._id === proj._id
                        ? 'bg-blue-50/70 text-brand-600 font-medium'
                        : 'text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-xs px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-600">
                        {proj.key}
                      </span>
                      <span className="truncate">{proj.title}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="border-t border-slate-100 mt-1 pt-1 px-2">
                <button
                  onClick={() => {
                    setProjectDropdownOpen(false);
                    onOpenCreateProject();
                  }}
                  className="w-full text-left px-2 py-1.5 text-xs font-medium text-brand-600 hover:bg-blue-50 rounded-lg flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Create New Project
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Global Search */}
        <div className="relative hidden md:block w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search tickets by key, title..."
            value={filters.search}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
            className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Right: Actions & User Info */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenCreateTicket}
          disabled={!activeProject}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-sm font-medium shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Create Issue</span>
        </button>

        {/* User profile dropdown / info */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
          <div className="flex items-center gap-2">
            <Avatar name={user?.name || 'User'} size="md" />
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold text-slate-800 leading-tight">
                {user?.name}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                {user?.role}
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            title="Log out"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

