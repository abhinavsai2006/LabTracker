import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { TicketModal } from '../tickets/TicketModal';
import { CreateTicketModal } from '../tickets/CreateTicketModal';
import { useProject } from '../../context/ProjectContext';

export const KanbanBoard = () => {
  const { tickets, moveTicketStatus, loadingTickets } = useProject();

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [defaultStatusForNewTicket, setDefaultStatusForNewTicket] = useState('todo');

  const todoTickets = tickets.filter((t) => t.status === 'todo');
  const inProgressTickets = tickets.filter((t) => t.status === 'in_progress');
  const doneTickets = tickets.filter((t) => t.status === 'done');

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleDropTicket = (ticketId, targetStatus) => {
    moveTicketStatus(ticketId, targetStatus);
  };

  const handleOpenCreateInStatus = (status) => {
    setDefaultStatusForNewTicket(status);
    setCreateModalOpen(true);
  };

  return (
    <div>
      {loadingTickets && (
        <div className="text-xs text-slate-400 mb-2 flex items-center gap-1.5 animate-pulse">
          <div className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
          <span>Refreshing board...</span>
        </div>
      )}

      {/* Board Columns container */}
      <div className="flex gap-4 overflow-x-auto pb-6">
        <KanbanColumn
          status="todo"
          tickets={todoTickets}
          onTicketClick={handleTicketClick}
          onDropTicket={handleDropTicket}
          onOpenCreateTicket={handleOpenCreateInStatus}
        />
        <KanbanColumn
          status="in_progress"
          tickets={inProgressTickets}
          onTicketClick={handleTicketClick}
          onDropTicket={handleDropTicket}
          onOpenCreateTicket={handleOpenCreateInStatus}
        />
        <KanbanColumn
          status="done"
          tickets={doneTickets}
          onTicketClick={handleTicketClick}
          onDropTicket={handleDropTicket}
          onOpenCreateTicket={handleOpenCreateInStatus}
        />
      </div>

      {/* Ticket Details & Edit Modal */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          isOpen={!!selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}

      {/* Create Ticket Modal */}
      <CreateTicketModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </div>
  );
};

