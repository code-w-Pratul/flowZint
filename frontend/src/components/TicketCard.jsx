import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Building2,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const priorityChip = (priority) =>
  priority === "High"
    ? "chip red"
    : priority === "Medium"
    ? "chip yellow"
    : "chip";

export default function TicketCard({
  t,
  index = 0,
  compact = false,
}) {
  const [
    id,
    complaint,
    created,
    category,
    priority,
    department,
  ] = t;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.03,
        type: "spring",
        stiffness: 220,
        damping: 22,
      }}
      className="brut-sm bg-white p-4 transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#111]"
      data-testid={`ticket-card-${id}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs font-bold">{id}</span>

        <span className={priorityChip(priority)}>
          <AlertCircle size={10} strokeWidth={3} />
          {priority}
        </span>
      </div>

      <div
        className={`mb-3 font-medium leading-snug ${
          compact ? "line-clamp-2 text-sm" : "text-[15px]"
        }`}
      >
        {complaint}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="chip gray">{category}</span>

        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
          <Building2 size={11} />
          {department}
        </span>

        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
          <Clock size={11} />
          {created}
        </span>
      </div>

      <Link
        to={`/ticket/${id}`}
        data-testid={`open-ticket-${id}`}
        className="inline-flex items-center gap-1 border-b-2 border-black pb-0.5 font-mono text-[11px] uppercase tracking-[0.2em] hover:border-[#e53935] hover:text-[#e53935]"
      >
        Open ticket
        <ArrowUpRight size={12} strokeWidth={3} />
      </Link>
    </motion.div>
  );
}