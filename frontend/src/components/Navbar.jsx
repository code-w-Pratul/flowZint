import React from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  PlusSquare,
  ArrowUpRight,
} from "lucide-react";
import avatarImg from "../data/pratulPhoto.jpg";

const links = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    testid: "nav-dashboard",
  },
  {
    to: "/tickets",
    label: "Tickets",
    icon: Ticket,
    testid: "nav-tickets",
  },
  {
    to: "/create",
    label: "Create",
    icon: PlusSquare,
    testid: "nav-create",
  },
];

export default function Navbar() {
  const loc = useLocation();

  return (
    <nav className="bg-white border-b-2 border-black" data-testid="navbar">
      {/* Top ticker */}
      <div className="bg-black text-[#f4f4f0] overflow-hidden">
        <div className="ticker-track font-mono text-[11px] uppercase tracking-[0.25em] py-1.5 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="px-6 opacity-80">
              ▲ FLOWZINT OPS · LIVE QUEUE · SLA 03:12 · TICKET VELOCITY +18% ·
              MEAN-TIME-TO-RESOLVE 4.2h · UPTIME 99.98% · REVENUE-AT-RISK
              MITIGATED ·
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
        <Link
          to="/"
          data-testid="brand-link"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-[#e53935] border-2 border-black grid place-items-center shadow-[4px_4px_0_0_#111]">
            <span className="font-display text-white text-xl leading-none">
              F
            </span>
          </div>

          <div className="leading-none">
            <div className="font-display text-2xl tracking-tighter">
              FlowZint
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60">
              Ops / v2.0
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2 ml-6">
          {links.map((link) => {
            const active =
              (link.to === "/" && loc.pathname === "/") ||
              (link.to !== "/" && loc.pathname.startsWith(link.to));

            const Icon = link.icon;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                data-testid={link.testid}
                className={`flex items-center gap-2 px-4 py-2 border-2 border-black font-semibold text-sm transition-transform ${
                  active
                    ? "bg-black text-[#f4f4f0] shadow-[3px_3px_0_0_#111]"
                    : "bg-white text-black hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#111]"
                }`}
              >
                <Icon size={16} strokeWidth={2.5} />
                {link.label}
              </NavLink>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/create"
            data-testid="cta-new-ticket"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border-2 border-black bg-[#f4d03f] font-bold text-sm shadow-[4px_4px_0_0_#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#111] transition-transform"
          >
            NEW TICKET
            <ArrowUpRight size={16} strokeWidth={3} />
          </Link>

          <div className="hidden md:flex items-center gap-3 pl-3 border-l-2 border-black">
            <div className="text-right leading-tight">
              {/* <div className="font-semibold text-sm">Ada Voss</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                Ops Lead
              </div> */}
            </div>

            <div className="w-10 h-10 border-2 border-black overflow-hidden bg-[#e0e0e0]">
              <img
                src={avatarImg}
                alt="avatar"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}