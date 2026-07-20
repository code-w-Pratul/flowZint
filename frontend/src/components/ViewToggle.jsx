import React from "react";
import { LayoutGrid, Table as TableIcon } from "lucide-react";

export default function ViewToggle({ view, onChange }) {
  const renderButton = (mode, label, Icon) => {
    const active = view === mode;

    return (
      <button
        type="button"
        onClick={() => onChange(mode)}
        data-testid={`view-toggle-${mode}`}
        className={`flex items-center gap-2 border-2 border-black px-4 py-2 text-sm font-semibold ${
          active
            ? "bg-black text-[#f4f4f0]"
            : "bg-white text-black"
        }`}
      >
        <Icon size={15} strokeWidth={2.5} />
        {label}
      </button>
    );
  };

  return (
    <div
      className="inline-flex shadow-[3px_3px_0_0_#111]"
      data-testid="view-toggle"
    >
      {renderButton("table", "TABLE", TableIcon)}
      {renderButton("kanban", "KANBAN", LayoutGrid)}
    </div>
  );
}