import React from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Minus,
  Flame,
  Bug,
  Sparkles,
  CheckSquare,
  TrendingUp,
} from 'lucide-react';

export const PriorityBadge = ({ priority = 'medium', showLabel = true }) => {
  const configs = {
    urgent: {
      label: 'Urgent',
      icon: Flame,
      style: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    high: {
      label: 'High',
      icon: ArrowUp,
      style: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    medium: {
      label: 'Medium',
      icon: Minus,
      style: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    low: {
      label: 'Low',
      icon: ArrowDown,
      style: 'bg-slate-100 text-slate-600 border-slate-200',
    },
  };

  const config = configs[priority.toLowerCase()] || configs.medium;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${config.style}`}
      title={`Priority: ${config.label}`}
    >
      <Icon className="w-3 h-3 stroke-[2.5]" />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};

export const TypeBadge = ({ type = 'bug', showLabel = true }) => {
  const configs = {
    bug: {
      label: 'Bug',
      icon: Bug,
      style: 'bg-red-50 text-red-600 border-red-200',
    },
    feature: {
      label: 'Feature',
      icon: Sparkles,
      style: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    task: {
      label: 'Task',
      icon: CheckSquare,
      style: 'bg-sky-50 text-sky-700 border-sky-200',
    },
    improvement: {
      label: 'Improvement',
      icon: TrendingUp,
      style: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  };

  const config = configs[type.toLowerCase()] || configs.task;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border ${config.style}`}
      title={`Type: ${config.label}`}
    >
      <Icon className="w-3 h-3 stroke-[2.2]" />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};

export const StatusBadge = ({ status = 'todo' }) => {
  const configs = {
    todo: {
      label: 'To Do',
      style: 'bg-slate-100 text-slate-700 border-slate-300',
    },
    in_progress: {
      label: 'In Progress',
      style: 'bg-blue-100 text-blue-800 border-blue-300',
    },
    done: {
      label: 'Done',
      style: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    },
  };

  const config = configs[status] || configs.todo;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.style}`}
    >
      {config.label}
    </span>
  );
};

