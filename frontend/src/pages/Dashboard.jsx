import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TicketIcon,
  Inbox,
  CheckCircle2,
  Flame,
  ArrowRight,
  Activity,
} from "lucide-react";

import API from "@/services/api";
import AnalyticsCard from "@/components/AnalyticsCard";
import DepartmentPieChart from "@/components/DepartmentPieChart";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([API.get("/analytics"), API.get("/tickets")])
      .then(([a, t]) => {
        setAnalytics(a.data);
        setRecent(t.data.slice(0, 5));
      })
      .catch(console.error);
  }, []);

  const loading = !analytics;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 brut bg-white p-8 relative overflow-hidden"
          data-testid="dashboard-hero"
        >
          <div className="overline opacity-60 mb-4">
            OPS · CONSOLE / TODAY
          </div>

          <h1 className="font-display text-6xl md:text-7xl leading-[0.9] tracking-tighter mb-6">
            Your queue,
            <br />
            <span className="bg-[#f4d03f] px-2">unblocked.</span>
          </h1>

          <p className="max-w-xl text-lg opacity-80 mb-6">
            A no-nonsense command deck for your support tickets — AI triage,
            fast search, and a kanban that actually feels like work.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/create"
              className="brut-btn primary"
              data-testid="hero-cta-create"
            >
              CREATE TICKET <ArrowRight size={16} strokeWidth={3} />
            </Link>

            <Link
              to="/tickets"
              className="brut-btn"
              data-testid="hero-cta-tickets"
            >
              VIEW QUEUE
            </Link>
          </div>

          <div className="absolute -right-4 -bottom-4 font-display text-[120px] leading-none tracking-tighter opacity-[0.06] select-none pointer-events-none">
            FZ
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-4 brut bg-black text-white p-8"
          data-testid="dashboard-live"
        >
          <div className="flex items-center gap-2 mb-6">
            <Activity size={16} className="text-[#f4d03f]" />
            <span className="overline text-[#f4d03f]">LIVE INDEX</span>
          </div>

          <div className="space-y-5">
            <Metric label="SLA Compliance" value="97.4%" />
            <Metric label="Avg. Response" value="12 min" />
            <Metric label="Resolution / Day" value="42" />
            <Metric
              label="Backlog"
              value={loading ? "—" : analytics.open_tickets}
            />
          </div>
        </motion.div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-40" />
          ))
        ) : (
          <>
            <AnalyticsCard
              testid="kpi-total"
              title="Total Tickets"
              value={analytics.total_tickets}
              delta="ALL TIME"
              accent="none"
              icon={TicketIcon}
            />

            <AnalyticsCard
              testid="kpi-open"
              title="Open"
              value={analytics.open_tickets}
              delta="AWAITING TRIAGE"
              accent="red"
              icon={Inbox}
            />

            <AnalyticsCard
              testid="kpi-resolved"
              title="Resolved"
              value={analytics.resolved_tickets}
              delta="THIS CYCLE"
              accent="green"
              icon={CheckCircle2}
            />

            <AnalyticsCard
              testid="kpi-high"
              title="High Priority"
              value={analytics.high_priority}
              delta="ESCALATE FAST"
              accent="yellow"
              icon={Flame}
            />
          </>
        )}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          {loading ? (
            <div className="skeleton h-96" />
          ) : (
            <DepartmentPieChart analytics={analytics} />
          )}
        </div>

        <div
          className="lg:col-span-7 brut bg-white p-6"
          data-testid="recent-tickets"
        >
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <div className="overline opacity-70">Recent</div>
              <h2 className="font-display text-2xl tracking-tighter">
                Latest in Queue
              </h2>
            </div>

            <Link
              to="/tickets"
              className="font-mono text-[11px] uppercase tracking-[0.2em] border-b-2 border-black hover:text-[#e53935] hover:border-[#e53935]"
              data-testid="see-all-tickets"
            >
              See all →
            </Link>
          </div>

          <div className="divide-y-2 divide-black/90">
            {recent.map((t) => (
              <Link
                key={t[0]}
                to={`/ticket/${t[0]}`}
                className="flex items-center gap-4 py-3 group hover:bg-[#f4f4f0]"
                data-testid={`recent-row-${t[0]}`}
              >
                <span className="font-mono text-xs font-bold w-20">
                  {t[0]}
                </span>

                <span className="flex-1 truncate">{t[1]}</span>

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

                <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                  {t[6]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="flex items-baseline justify-between border-b border-white/20 pb-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
        {label}
      </span>

      <span className="font-display text-2xl tracking-tighter text-white">
        {value}
      </span>
    </div>
  );
}