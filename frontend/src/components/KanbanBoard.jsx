import React from "react";
import { AnimatePresence } from "framer-motion";

import TicketCard from "@/components/TicketCard";

const COLUMNS = [
  {
    key: "Open",
    accent: "bg-[#e53935] text-white",
    tag: "01 · INBOUND",
  },
  {
    key: "In Progress",
    accent: "bg-[#f4d03f] text-black",
    tag: "02 · ACTIVE",
  },
  {
    key: "Resolved",
    accent: "bg-[#b5e48c] text-[#0d3b16]",
    tag: "03 · CLOSED",
  },
];

export default function KanbanBoard({ tickets }) {
  const grouped = COLUMNS.reduce((acc, column) => {
    acc[column.key] = tickets.filter((ticket) => ticket[6] === column.key);
    return acc;
  }, {});

  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-3"
      data-testid="kanban-board"
    >
      {COLUMNS.map((column) => (
        <div
          key={column.key}
          className="brut bg-[#f4f4f0] p-0"
          data-testid={`kanban-col-${column.key
            .toLowerCase()
            .replace(/\s/g, "-")}`}
        >
          <div
            className={`flex items-center justify-between border-b-2 border-black px-4 py-3 ${column.accent}`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-80">
                {column.tag}
              </span>

              <span className="font-display text-lg leading-none">
                {column.key}
              </span>
            </div>

            <span className="bg-black px-2 py-0.5 font-mono text-sm font-bold text-white">
              {grouped[column.key].length}
            </span>
          </div>

          <div className="thin-scroll flex min-h-75 max-h-[70vh] flex-col gap-4 overflow-y-auto p-4">
            <AnimatePresence>
              {grouped[column.key].length === 0 ? (
                <div className="border-2 border-dashed border-black/40 p-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] opacity-60">
                  No tickets in this lane
                </div>
              ) : (
                grouped[column.key].map((ticket, index) => (
                  <TicketCard
                    key={ticket[0]}
                    t={ticket}
                    index={index}
                    compact
                  />
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      ))}
    </div>
  );
}