import React, { useState } from 'react';
import { TicketCard } from './TicketCard';
import { Plus } from 'lucide-react';

const columnStyles = {
  todo: {
    title: 'To Do',
    dot: 'bg-slate-400',
    countBadge: 'bg-slate-200 text-slate-700',
    dropHighlight: 'ring-2 ring-slate-400 bg-slate-100/80',
  },
  in_progress: {
    title: 'In Progress',
    dot: 'bg-blue-500',
    countBadge: 'bg-blue-100 text-blue-700',
    dropHighlight: 'ring-2 ring-blue-500 bg-blue-50/50',
  },
  done: {
    title: 'Done',
    dot: 'bg-emerald-500',
    countBadge: 'bg-emerald-100 text-emerald-700',
    dropHighlight: 'ring-2 ring-emerald-500 bg-emerald-50/50',
  },
};

export const KanbanColumn = ({
  status,
  tickets = [],
  onTicketClick,
  onDropTicket,
  onOpenCreateTicket,
}) => {
  const [isOver, setIsOver] = useState(false);
  const style = columnStyles[status] || columnStyles.todo;

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = (e) => {
    // Check if target left column boundaries
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setIsOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    const ticketId = e.dataTransfer.getData('text/plain');
    if (ticketId && onDropTicket) {
      onDropTicket(ticketId, status);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col flex-1 min-w-[280px] max-w-md bg-slate-100/70 rounded-2xl p-3 border border-slate-200/80 transition-all duration-200 ${
        isOver ? style.dropHighlight : ''
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3 px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            {style.title}
          </h3>
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.countBadge}`}
          >
            {tickets.length}
          </span>
        </div>

        <button
          onClick={() => onOpenCreateTicket(status)}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          title={`Add ticket to ${style.title}`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Ticket List in Column */}
      <div className="flex-1 space-y-2.5 overflow-y-auto min-h-[400px] max-h-[calc(100vh-230px)] pr-1">
        {tickets.length === 0 ? (
          <div className="h-32 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-400">
            Drop cards here
          </div>
        ) : (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket._id}
              ticket={ticket}
              onClick={onTicketClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

