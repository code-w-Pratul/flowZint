import React from "react";
import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder,
}) {
  return (
    <div className="flex items-stretch gap-0" data-testid="search-bar">
      <div className="flex flex-1 items-center gap-2 border-2 border-black bg-white px-4">
        <Search size={16} strokeWidth={2.5} />

        <input
          data-testid="search-input"
          value={value}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder={
            placeholder || "Search tickets by ID, category, priority…"
          }
          className="flex-1 bg-transparent py-3 outline-none placeholder:text-black/40"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange({ target: { value: "" } })}
            data-testid="search-clear"
            className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60 hover:opacity-100"
          >
            clear
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onSearch}
        data-testid="search-submit"
        className="brut-btn primary"
        style={{ boxShadow: "none" }}
      >
        SEARCH
      </button>
    </div>
  );
}