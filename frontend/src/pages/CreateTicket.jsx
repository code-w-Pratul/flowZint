import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Sparkles, Zap, ArrowRight } from "lucide-react";

import API from "@/services/api";

const templates = [
  "My last invoice was double-charged after the plan upgrade.",
  "The mobile app crashes when I try to open notifications.",
  "Package arrived damaged, requesting a replacement.",
  "Cannot reset my password — the email never arrives.",
];

export default function CreateTicket() {
  const [complaint, setComplaint] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = () => {
    if (!complaint.trim()) {
      toast.error("Please enter a complaint");
      return;
    }

    setLoading(true);

    API.post("/analyze", {
      message: complaint,
    })
      .then((res) => {
        toast.success(
          res.data?.id
            ? `Ticket ${res.data.id} created`
            : "Ticket created"
        );

        navigate("/tickets");
      })
      .catch(() => toast.error("Something went wrong"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Form */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 brut bg-white p-8"
          data-testid="create-form-card"
        >
          <div className="overline opacity-70 mb-2">
            Intake · AI-assisted
          </div>

          <h1 className="font-display text-5xl md:text-6xl tracking-tighter leading-[0.95] mb-3">
            Describe the
            <br />
            <span className="bg-[#e53935] text-white px-2">
              problem.
            </span>
          </h1>

          <p className="opacity-70 mb-6 max-w-xl">
            Paste the customer complaint below. Our triage engine will
            categorise, prioritise, and route it to the right department in
            under a second.
          </p>

          <label className="overline opacity-70 block mb-2">
            Customer complaint
          </label>

          <textarea
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            placeholder="e.g. My last invoice was double-charged after the plan upgrade…"
            className="brut-textarea min-h-55 resize-y font-normal"
            data-testid="complaint-textarea"
          />

          {/* Quick Templates */}
          <div className="mt-5">
            <div className="overline opacity-70 mb-3">
              Quick templates
            </div>

            <div className="flex flex-wrap gap-2">
              {templates.map((t) => (
                <button
                  key={t}
                  onClick={() => setComplaint(t)}
                  className="text-left text-xs border-2 border-black bg-white px-3 py-2 max-w-xs hover:bg-[#f4d03f] hover:shadow-[3px_3px_0_0_#111] transition"
                  data-testid={`template-${t.slice(0, 10)}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60">
              {complaint.length} chars ·{" "}
              {complaint
                .trim()
                .split(/\s+/)
                .filter(Boolean).length}{" "}
              words
            </div>

            <button
              onClick={submit}
              disabled={loading}
              className="brut-btn accent text-black"
              data-testid="analyze-button"
            >
              <Sparkles size={16} strokeWidth={2.5} />

              {loading
                ? "ANALYZING…"
                : "ANALYZE COMPLAINT"}

              <ArrowRight size={16} strokeWidth={3} />
            </button>
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-4 space-y-6"
        >
          <div
            className="brut bg-black text-[#f4f4f0] p-6 relative overflow-hidden"
            data-testid="info-triage"
          >
            <div
              className="absolute inset-0 opacity-[0.08] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1595411425732-e69c1abe2763?crop=entropy&cs=srgb&fm=jpg&q=85&w=800)",
              }}
            />

            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Zap
                  size={14}
                  className="text-[#f4d03f]"
                />

                <span className="overline text-[#f4d03f]">
                  Triage engine
                </span>
              </div>

              <h3 className="font-display text-2xl tracking-tighter mb-4">
                What happens next?
              </h3>

              <ol className="space-y-3">
                <Step
                  n="01"
                  text="AI parses the complaint & extracts intent."
                />
                <Step
                  n="02"
                  text="Category + priority inferred from context."
                />
                <Step
                  n="03"
                  text="Routed to Finance / Support / Logistics."
                />
                <Step
                  n="04"
                  text="Playbook & summary generated for the agent."
                />
              </ol>
            </div>
          </div>

          <div
            className="brut bg-[#f4d03f] p-6"
            data-testid="info-tip"
          >
            <div className="overline mb-2">
              PRO TIP
            </div>

            <p className="font-medium leading-snug">
              Include the order ID, plan, or timestamp — richer
              context yields sharper triage and faster resolution.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Step({ n, text }) {
  return (
    <li className="flex items-start gap-3">
      <span className="font-mono text-xs font-bold bg-[#f4d03f] text-black px-1.5 py-0.5">
        {n}
      </span>

      <span className="text-sm opacity-90">
        {text}
      </span>
    </li>
  );
}