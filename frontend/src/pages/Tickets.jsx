import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Filter } from "lucide-react";

import API from "@/services/api";
import SearchBar from "@/components/SearchBar";
import ViewToggle from "@/components/ViewToggle";
import KanbanBoard from "@/components/KanbanBoard";
import { toast } from "sonner";

const priorities = ["All", "High", "Medium", "Low"];
const departments = ["All", "Finance", "Support", "Logistics"];

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("table");
  const [prio, setPrio] = useState("All");
  const [dept, setDept] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/tickets")
      .then((r) => setTickets(r.data))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = () => {
    if (!query.trim()) {
      API.get("/tickets").then((r) => setTickets(r.data));
      return;
    }

    API.get(`/search?q=${encodeURIComponent(query)}`).then((r) =>
      setTickets(r.data)
    );
  };

  const handleExport = () => {
    const base =
      process.env.REACT_APP_API_URL ||
      process.env.REACT_APP_BACKEND_URL ||
      "";

    if (base) {
      window.open(`${base}/export`, "_blank");
    } else {
      toast.info("Configure REACT_APP_API_URL to enable export");
    }
  };

  const filtered = useMemo(() => {
    return tickets.filter((t) => {
      if (prio !== "All" && t[4] !== prio) return false;
      if (dept !== "All" && t[5] !== dept) return false;
      return true;
    });
  }, [tickets, prio, dept]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="overline opacity-70">Ticket Queue</div>

          <h1 className="font-display text-5xl md:text-6xl tracking-tighter leading-[0.95]">
            All tickets
            <span className="font-mono text-lg align-top ml-3 opacity-60">
              [{filtered.length}]
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <ViewToggle view={view} onChange={setView} />

          <button
            onClick={handleExport}
            className="brut-btn accent"
            data-testid="export-button"
          >
            <Download size={16} strokeWidth={2.5} />
            EXPORT XLSX
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
        <div className="md:col-span-8">
          <SearchBar
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onSearch={handleSearch}
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-3">
          <div className="flex items-center gap-2 border-2 border-black px-3 bg-white h-full">
            <Filter size={14} strokeWidth={2.5} />

            <select
              value={prio}
              onChange={(e) => setPrio(e.target.value)}
              className="bg-transparent outline-none py-3 font-mono text-xs uppercase tracking-[0.15em]"
              data-testid="filter-priority"
            >
              {priorities.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="brut-input font-mono text-xs uppercase tracking-[0.15em]"
            data-testid="filter-department"
          >
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-6"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-40" />
            ))}
          </motion.div>
        ) : view === "table" ? (
          <motion.div
            key="table"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="brut bg-white overflow-hidden"
            data-testid="tickets-table-wrap"
          >
            <div className="overflow-x-auto">
              <table
                className="w-full border-collapse"
                data-testid="tickets-table"
              >
                <thead>
                  <tr className="bg-black text-[#f4f4f0]">
                    {[
                      "ID",
                      "Complaint",
                      "Category",
                      "Priority",
                      "Department",
                      "Status",
                      "",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] border-r border-white/10 last:border-r-0"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-10 text-center">
                        <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
                          No tickets match these filters.
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filtered.map((t, i) => (
                      <tr
                        key={t[0]}
                        data-testid={`ticket-row-${t[0]}`}
                        className={`border-t-2 border-black/90 hover:bg-[#f4d03f]/30 ${
                          i % 2 === 0 ? "bg-white" : "bg-[#f4f4f0]"
                        }`}
                      >
                        <td className="px-4 py-3 font-mono text-xs font-bold">
                          <Link
                            to={`/ticket/${t[0]}`}
                            className="hover:text-[#e53935]"
                          >
                            {t[0]}
                          </Link>
                        </td>

                        <td className="px-4 py-3 max-w-md truncate">
                          {t[1]}
                        </td>

                        <td className="px-4 py-3">
                          <span className="chip gray">{t[3]}</span>
                        </td>

                        <td className="px-4 py-3">
                          <span
                            className={`chip ${
                              t[4] === "High"
                                ? "red"
                                : t[4] === "Medium"
                                ? "yellow"
                                : "gray"
                            }`}
                          >
                            {t[4]}
                          </span>
                        </td>

                        <td className="px-4 py-3 font-mono text-xs">
                          {t[5]}
                        </td>

                        <td className="px-4 py-3">
                          <span
                            className={`chip ${
                              t[6] === "Open"
                                ? "red"
                                : t[6] === "In Progress"
                                ? "yellow"
                                : "green"
                            }`}
                          >
                            {t[6]}
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          <Link
                            to={`/ticket/${t[0]}`}
                            className="font-mono text-[10px] uppercase tracking-[0.2em] border-b-2 border-black hover:text-[#e53935] hover:border-[#e53935]"
                            data-testid={`table-open-${t[0]}`}
                          >
                            Open →
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="kanban"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
          >
            <KanbanBoard tickets={filtered} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}