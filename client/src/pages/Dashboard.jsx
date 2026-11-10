import React, { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { useNavigate } from 'react-router-dom';
import { TypeBadge, PriorityBadge, StatusBadge } from '../components/common/Badge';
import { TicketModal } from '../components/tickets/TicketModal';
import {
  KanbanSquare,
  Bug,
  Clock,
  CheckCircle2,
  ListTodo,
  TrendingUp,
  ArrowRight,
  Flame,
} from 'lucide-react';

export const Dashboard = () => {
  const { activeProject, tickets } = useProject();
  const navigate = useNavigate();
  const [selectedTicket, setSelectedTicket] = useState(null);

  const total = tickets.length;
  const bugs = tickets.filter((t) => t.type === 'bug').length;
  const inProgress = tickets.filter((t) => t.status === 'in_progress').length;
  const completed = tickets.filter((t) => t.status === 'done').length;
  const urgent = tickets.filter((t) => t.priority === 'urgent' && t.status !== 'done').length;

  const recentTickets = [...tickets]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const metricCards = [
    {
      label: 'Total Issues',
      value: total,
      icon: ListTodo,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      label: 'Open Bugs',
      value: bugs,
      icon: Bug,
      color: 'bg-rose-50 text-rose-600 border-rose-200',
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: Clock,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Project Overview</h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time status for project:{' '}
            <strong className="text-slate-700 font-semibold">
              {activeProject?.title} ({activeProject?.key})
            </strong>
          </p>
        </div>

        <button
          onClick={() => navigate('/board')}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
        >
          <KanbanSquare className="w-4 h-4" />
          <span>Open Kanban Board</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </button>
      </div>

      {/* Urgent alert banner if urgent tickets exist */}
      {urgent > 0 && (
        <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium">
          <Flame className="w-4 h-4 text-rose-600 shrink-0" />
          <span>
            Attention: There {urgent === 1 ? 'is' : 'are'}{' '}
            <strong>{urgent} urgent uncompleted issue(s)</strong> requiring team focus.
          </span>
        </div>
      )}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-slate-800 mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl border ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Two column: Workflow Progress & Recent Issues */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Breakdown */}
        <div className="lg:col-span-1 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Sprint Completion</h3>
            <span className="text-xs font-semibold text-brand-600">
              {total > 0 ? Math.round((completed / total) * 100) : 0}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
              className="bg-emerald-500 transition-all duration-500"
            />
            <div
              style={{ width: `${total > 0 ? (inProgress / total) * 100 : 0}%` }}
              className="bg-blue-500 transition-all duration-500"
            />
          </div>

          <div className="space-y-2 pt-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Done
              </span>
              <span className="font-semibold">{completed}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                In Progress
              </span>
              <span className="font-semibold">{inProgress}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                To Do
              </span>
              <span className="font-semibold">{total - inProgress - completed}</span>
            </div>
          </div>
        </div>

        {/* Recent Issues List */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800">Recent Issues</h3>
            <button
              onClick={() => navigate('/issues')}
              className="text-xs text-brand-600 hover:text-brand-700 font-medium hover:underline"
            >
              View all ({total})
            </button>
          </div>

          <div className="space-y-2">
            {recentTickets.length === 0 ? (
              <div className="text-xs text-slate-400 py-6 text-center">
                No tickets logged yet in this project.
              </div>
            ) : (
              recentTickets.map((ticket) => (
                <div
                  key={ticket._id}
                  onClick={() => setSelectedTicket(ticket)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 truncate pr-2">
                    <TypeBadge type={ticket.type} showLabel={false} />
                    <span className="font-mono text-xs font-bold text-brand-600">
                      {ticket.key}
                    </span>
                    <span className="text-xs font-medium text-slate-800 truncate">
                      {ticket.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <PriorityBadge priority={ticket.priority} showLabel={false} />
                    <StatusBadge status={ticket.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          isOpen={!!selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </div>
  );
};

