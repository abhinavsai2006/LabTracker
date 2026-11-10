import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  KanbanSquare,
  ListTodo,
  FolderGit2,
  Bug,
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export const Sidebar = () => {
  const { activeProject } = useProject();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Kanban Board', path: '/board', icon: KanbanSquare },
    { name: 'All Issues', path: '/issues', icon: ListTodo },
    { name: 'Projects', path: '/projects', icon: FolderGit2 },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 min-h-screen border-r border-slate-800">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <Bug className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-white text-base tracking-tight leading-tight">
            LabTracker
          </h1>
          <p className="text-[11px] text-slate-400 font-medium">Issue & Bug Tracker</p>
        </div>
      </div>

      {/* Active Project Info Banner */}
      {activeProject && (
        <div className="px-4 py-3 mx-3 my-3 bg-slate-800/60 rounded-xl border border-slate-700/50">
          <div className="text-[11px] uppercase font-semibold text-slate-400 tracking-wider mb-1">
            Current Project
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded text-xs font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
              {activeProject.key}
            </span>
            <span className="text-sm font-medium text-white truncate">
              {activeProject.title}
            </span>
          </div>
        </div>
      )}

      {/* Main Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              <Icon className="w-4 h-4 stroke-[2]" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 text-xs text-slate-500">
        <div className="flex items-center justify-between mb-1">
          <span>Sprint Status</span>
          <span className="text-emerald-400 font-medium">Active</span>
        </div>
        <p className="text-[11px] text-slate-500">MERN Bug Tracker v1.0</p>
      </div>
    </aside>
  );
};

