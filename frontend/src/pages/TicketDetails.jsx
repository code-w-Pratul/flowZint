import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  Sparkles,
  ListChecks,
  History,
  Building2,
  AlertCircle,
  Tag,
  RefreshCcw,
} from "lucide-react";

import API from "@/services/api";

export default function TicketDetails() {
  const { id } = useParams();

  const [ticket, setTicket] = useState({});
  const [summary, setSummary] = useState("");
  const [resolution, setResolution] = useState([]);
  const [history, setHistory] = useState([]);
  const [newStatus, setNewStatus] = useState("Open");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);

    Promise.all([
      API.get(`/ticket/${id}`),
      API.get(`/ticket/${id}/summary`),
      API.get(`/ticket/${id}/resolution`),
      API.get(`/ticket/${id}/history`),
    ])
      .then(([t, s, r, h]) => {
        setTicket(t.data);
        setNewStatus(t.data.status);
        setSummary(s.data.summary);
        setResolution(r.data.steps || []);
        setHistory(h.data || []);
      })
      .catch((e) => {
        console.error(e);
        toast.error("Unable to load ticket");
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const updateStatus = () => {
    setSaving(true);

    API.put(`/ticket/${id}/status`, {
      status: newStatus,
    })
      .then(() => {
        toast.success(`Status → ${newStatus}`);
        load();
      })
      .catch(() => toast.error("Failed to update status"))
      .finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="skeleton h-96" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link
        to="/tickets"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] mb-6 hover:text-[#e53935]"
        data-testid="back-to-tickets"
      >
        <ArrowLeft size={12} strokeWidth={3} />
        Back to queue
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="brut bg-white p-8 mb-8"
        data-testid="ticket-header"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-[0.25em] mb-2">
              TICKET · {ticket.id}
            </div>

            <h1 className="font-display text-4xl md:text-5xl leading-[0.95] tracking-tighter mb-4 max-w-3xl">
              {ticket.complaint}
            </h1>

            <div className="flex flex-wrap gap-2">
              <span className="chip gray">
                <Tag size={11} />
                {ticket.category}
              </span>

              <span
                className={`chip ${
                  ticket.priority === "High"
                    ? "red"
                    : ticket.priority === "Medium"
                    ? "yellow"
                    : "gray"
                }`}
              >
                <AlertCircle size={11} />
                {ticket.priority}
              </span>

              <span className="chip gray">
                <Building2 size={11} />
                {ticket.department}
              </span>

              <span
                className={`chip ${
                  ticket.status === "Open"
                    ? "red"
                    : ticket.status === "In Progress"
                    ? "yellow"
                    : "green"
                }`}
              >
                {ticket.status}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main */}
        <div className="lg:col-span-8 space-y-6">
          {/* AI Summary */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="brut bg-white p-6"
            data-testid="ai-summary"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#f4d03f] border-2 border-black grid place-items-center">
                <Sparkles size={14} strokeWidth={2.5} />
              </div>

              <div>
                <div className="overline opacity-70">AI Summary</div>
                <div className="font-display text-xl tracking-tighter leading-none">
                  Brief
                </div>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed">{summary}</p>
          </motion.div>

          {/* Resolution */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="brut bg-white p-6"
            data-testid="resolution-steps"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#e53935] border-2 border-black grid place-items-center">
                <ListChecks
                  size={14}
                  strokeWidth={2.5}
                  className="text-white"
                />
              </div>

              <div>
                <div className="overline opacity-70">Resolution</div>
                <div className="font-display text-xl tracking-tighter leading-none">
                  Playbook Steps
                </div>
              </div>
            </div>

            <ol className="space-y-3">
              {resolution.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 border-t-2 border-black/90 pt-3 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono text-xs font-bold bg-black text-white px-2 py-0.5 mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1">{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Status Panel */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="brut bg-black text-white p-6"
            data-testid="status-panel"
          >
            <div className="overline text-[#f4d03f] mb-2">
              CURRENT STATUS
            </div>

            <div className="font-display text-3xl tracking-tighter mb-5">
              {ticket.status}
            </div>

            <label className="block mb-2 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
              Move to
            </label>

            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full border-2 border-[#f4f4f0] bg-black text-[#f4f4f0] px-3 py-2.5 mb-4 font-mono text-sm focus:outline-none"
              data-testid="status-select"
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <button
              onClick={updateStatus}
              disabled={saving || newStatus === ticket.status}
              className="w-full flex items-center justify-center gap-2 bg-[#f4d03f] text-black border-2 border-[#f4d03f] font-bold py-2.5 hover:bg-[#e53935] hover:text-white hover:border-[#e53935] disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="update-status-btn"
            >
              <RefreshCcw size={14} strokeWidth={3} />
              {saving ? "UPDATING…" : "UPDATE STATUS"}
            </button>
          </motion.div>

          {/* History */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="brut bg-white p-6"
            data-testid="history-panel"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white border-2 border-black grid place-items-center">
                <History size={14} strokeWidth={2.5} />
              </div>

              <div>
                <div className="overline opacity-70">Timeline</div>
                <div className="font-display text-xl tracking-tighter leading-none">
                  Status History
                </div>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-black">
              {history.map((item, i) => (
                <div key={i} className="mb-5 last:mb-0 relative">
                  <span className="absolute -left-7.25 top-1 w-4 h-4 bg-[#e53935] border-2 border-black" />

                  <div className="font-semibold">{item[0]}</div>

                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60 mt-0.5">
                    {item[1]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}