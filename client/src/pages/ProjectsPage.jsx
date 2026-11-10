import React, { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { CreateProjectModal } from '../components/projects/CreateProjectModal';
import { FolderGit2, Plus, Users, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';

export const ProjectsPage = () => {
  const { projects, activeProject, setActiveProject, deleteProject } = useProject();
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleDelete = async (e, projectId, title) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${title}"? All its issues and comments will be permanently deleted.`)) {
      await deleteProject(projectId);
    }
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Projects</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your project workspaces, track sprint progress, and collaborate.
          </p>
        </div>

        <button
          onClick={() => setCreateModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-sm font-medium shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => {
          const isActive = activeProject?._id === project._id;
          return (
            <div
              key={project._id}
              onClick={() => setActiveProject(project)}
              className={`p-5 rounded-2xl bg-white border transition-all cursor-pointer relative flex flex-col justify-between ${
                isActive
                  ? 'border-brand-500 ring-2 ring-brand-500/10 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center font-bold font-mono text-xs shadow-sm">
                      {project.key}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-800 line-clamp-1">
                        {project.title}
                      </h3>
                      <div className="text-[11px] text-slate-400">
                        Owner: {project.owner?.name || 'You'}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleDelete(e, project._id, project.title)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                  {project.description || 'No description provided for this project.'}
                </p>
              </div>

              {/* Stats footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-slate-500">
                  <div className="flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                    <span>{project.stats?.openTickets || 0} Open</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{project.stats?.doneTickets || 0} Done</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-slate-400">
                  <Users className="w-3.5 h-3.5" />
                  <span>{project.members?.length || 1}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CreateProjectModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </div>
  );
};

