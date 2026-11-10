import React, { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { TicketFilters } from '../components/tickets/TicketFilters';
import { TypeBadge, PriorityBadge, StatusBadge } from '../components/common/Badge';
import { Avatar } from '../components/common/Avatar';
import { TicketModal } from '../components/tickets/TicketModal';
import { ListTodo, ArrowUpDown } from 'lucide-react';

export const IssuesPage = () => {
  const { tickets, activeProject, loadingTickets } = useProject();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [sortField, setSortField] = useState('createdAt');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedTickets = [...tickets].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'assignee') {
      aVal = a.assignee?.name || '';
      bVal = b.assignee?.name || '';
    }

    if (aVal < bVal) return sortAsc ? -1 : 1;
    if (aVal > bVal) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800">All Issues</h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse, filter, and manage all logged issues for{' '}
            <strong className="text-slate-700 font-semibold">
              {activeProject?.title || 'active project'}
            </strong>
            .
          </p>
        </div>
        <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
          Total: {tickets.length}
        </div>
      </div>

      {/* Filter toolbar */}
      <TicketFilters />

      {/* Table view */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
              <tr>
                <th
                  onClick={() => handleSort('type')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Type
                </th>
                <th
                  onClick={() => handleSort('key')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Key
                </th>
                <th
                  onClick={() => handleSort('title')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Title / Summary
                </th>
                <th
                  onClick={() => handleSort('status')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Status
                </th>
                <th
                  onClick={() => handleSort('priority')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Priority
                </th>
                <th
                  onClick={() => handleSort('assignee')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Assignee
                </th>
                <th
                  onClick={() => handleSort('createdAt')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                >
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {loadingTickets ? (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-slate-400">
                    Loading issues...
                  </td>
                </tr>
              ) : sortedTickets.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-slate-400">
                    <ListTodo className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    No issues found matching your filters.
                  </td>
                </tr>
              ) : (
                sortedTickets.map((ticket) => (
                  <tr
                    key={ticket._id}
                    onClick={() => setSelectedTicket(ticket)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4">
                      <TypeBadge type={ticket.type} showLabel={false} />
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-brand-600">
                      {ticket.key}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800 max-w-md truncate">
                      {ticket.title}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="py-3 px-4">
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="py-3 px-4">
                      {ticket.assignee ? (
                        <div className="flex items-center gap-1.5">
                          <Avatar name={ticket.assignee.name} size="sm" />
                          <span className="truncate max-w-[100px]">
                            {ticket.assignee.name}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(ticket.createdAt).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
