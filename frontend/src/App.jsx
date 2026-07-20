import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import TicketDetails from "./pages/TicketDetails";
import CreateTicket from "./pages/CreateTicket";

function App() {
  return (
    <div className="min-h-screen" data-testid="app-root">
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/ticket/:id" element={<TicketDetails />} />
        <Route path="/create" element={<CreateTicket />} />
      </Routes>

      <footer className="mt-16 border-t-2 border-black bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center">
          <div className="font-mono text-xs uppercase tracking-[0.2em]">
            FLOWZINT · CUSTOMER OPS INFRASTRUCTURE · v2.0
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
            BUILT FOR TICKET VELOCITY · 2026
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;