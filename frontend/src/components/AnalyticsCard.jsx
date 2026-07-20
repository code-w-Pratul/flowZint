import React from "react";
import { motion } from "framer-motion";

export default function AnalyticsCard({
  title,
  value,
  delta,
  accent,
  icon: Icon,
  testid,
}) {
  const accentClass =
    accent === "red"
      ? "bg-[#e53935] text-white"
      : accent === "yellow"
      ? "bg-[#f4d03f] text-black"
      : accent === "green"
      ? "bg-[#b5e48c] text-[#0d3b16]"
      : "bg-white text-black";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 20,
      }}
      className="brut bg-white flex flex-col gap-4 p-6"
      data-testid={testid || "analytics-card"}
    >
      <div className="flex items-start justify-between">
        <div className="overline opacity-70">{title}</div>

        {Icon && (
          <div
            className={`grid h-9 w-9 place-items-center border-2 border-black ${accentClass}`}
          >
            <Icon size={16} strokeWidth={2.5} />
          </div>
        )}
      </div>

      <div className="font-display text-5xl leading-none tracking-tighter">
        {value ?? "—"}
      </div>

      {delta && (
        <div className="font-mono text-xs uppercase tracking-[0.15em] opacity-60">
          {delta}
        </div>
      )}
    </motion.div>
  );
}