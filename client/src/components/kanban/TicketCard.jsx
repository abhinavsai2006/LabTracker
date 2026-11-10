import React from 'react';
import { TypeBadge, PriorityBadge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import { GripVertical, MoreHorizontal } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export const TicketCard = ({ ticket, onClick, onDragStart }) => {
  const { moveTicketStatus } = useProject();

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', ticket._id);
    e.dataTransfer.effectAllowed = 'move';
    if (onDragStart) onDragStart(ticket);
  };

  const handleQuickMove = (e, newStatus) => {
    e.stopPropagation();
    moveTicketStatus(ticket._id, newStatus);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onClick(ticket)}
      className="group relative bg-white p-3.5 rounded-xl border border-slate-200/80 hover:border-brand-500/50 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer active:cursor-grabbing hover:-translate-y-0.5"
    >
      {/* Top row: Type, Key, Priority */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <TypeBadge type={ticket.type} showLabel={false} />
          <span className="text-xs font-mono font-semibold text-slate-500 group-hover:text-brand-600 transition-colors">
            {ticket.key}
          </span>
        </div>
        <PriorityBadge priority={ticket.priority} showLabel={false} />
      </div>

      {/* Ticket Title */}
      <h4 className="text-sm font-medium text-slate-800 line-clamp-2 mb-3 leading-snug group-hover:text-brand-600 transition-colors">
        {ticket.title}
      </h4>

      {/* Tags */}
      {ticket.tags && ticket.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {ticket.tags.slice(0, 2).map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium"
            >
              #{tag}
            </span>
          ))}
          {ticket.tags.length > 2 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-400">
              +{ticket.tags.length - 2}
            </span>
          )}
        </div>
      )}

      {/* Bottom row: Assignee avatar & Quick status shift buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          {ticket.assignee ? (
            <div className="flex items-center gap-1.5" title={`Assigned to ${ticket.assignee.name}`}>
              <Avatar name={ticket.assignee.name} size="sm" />
              <span className="text-[11px] text-slate-600 truncate max-w-[80px]">
                {ticket.assignee.name.split(' ')[0]}
              </span>
            </div>
          ) : (
            <span className="text-[11px] text-slate-400 italic">Unassigned</span>
          )}
        </div>

        {/* Quick move buttons */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-slate-50 rounded-lg p-0.5 border border-slate-200"
        >
          {ticket.status !== 'todo' && (
            <button
              onClick={(e) => handleQuickMove(e, 'todo')}
              title="Move to To Do"
              className="text-[10px] px-1.5 py-0.5 hover:bg-slate-200 text-slate-600 rounded transition-colors"
            >
              To Do
            </button>
          )}
          {ticket.status !== 'in_progress' && (
            <button
              onClick={(e) => handleQuickMove(e, 'in_progress')}
              title="Move to In Progress"
              className="text-[10px] px-1.5 py-0.5 hover:bg-blue-100 text-blue-700 rounded transition-colors"
            >
              Prog
            </button>
          )}
          {ticket.status !== 'done' && (
            <button
              onClick={(e) => handleQuickMove(e, 'done')}
              title="Move to Done"
              className="text-[10px] px-1.5 py-0.5 hover:bg-emerald-100 text-emerald-700 rounded transition-colors"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

