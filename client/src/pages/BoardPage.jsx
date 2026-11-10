import React from 'react';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { TicketFilters } from '../components/tickets/TicketFilters';
import { useProject } from '../context/ProjectContext';
import { KanbanSquare } from 'lucide-react';

export const BoardPage = () => {
  const { activeProject } = useProject();

  if (!activeProject) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <KanbanSquare className="w-12 h-12 text-slate-300 mb-3" />
        <h2 className="text-lg font-semibold text-slate-700">No Project Selected</h2>
        <p className="text-sm text-slate-500 mt-1">
          Select or create a project from the top bar to view its Kanban board.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Page Title & Project Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold">
              {activeProject.key}
            </span>
            <h1 className="text-xl font-bold text-slate-800">
              {activeProject.title} Board
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            {activeProject.description || 'Drag and drop tickets between columns to update their workflow status.'}
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <TicketFilters />

      {/* Kanban Board */}
      <KanbanBoard />
    </div>
  );
};

