// Mock data — used as fallback when the real backend is unreachable so the UI
// always renders in preview. The shape mirrors the original API contracts.
// Tickets are arrays:
// [id, complaint, created_at, category, priority, department, status]

const _tickets = [
  [
    "FZ-1042",
    "My last invoice was double-charged after the plan upgrade.",
    "2026-01-08",
    "Billing",
    "High",
    "Finance",
    "Open",
  ],
  [
    "FZ-1043",
    "The mobile app crashes when I try to open notifications.",
    "2026-01-08",
    "Bug",
    "High",
    "Support",
    "In Progress",
  ],
  [
    "FZ-1044",
    "Package arrived damaged, requesting a replacement or refund.",
    "2026-01-09",
    "Delivery",
    "Medium",
    "Logistics",
    "Open",
  ],
  [
    "FZ-1045",
    "Cannot reset my password — the email never arrives.",
    "2026-01-09",
    "Account",
    "Medium",
    "Support",
    "Resolved",
  ],
  [
    "FZ-1046",
    "How do I export my monthly reports to CSV?",
    "2026-01-10",
    "How-to",
    "Low",
    "Support",
    "Resolved",
  ],
  [
    "FZ-1047",
    "Refund not credited even after 10 business days.",
    "2026-01-10",
    "Refund",
    "High",
    "Finance",
    "In Progress",
  ],
  [
    "FZ-1048",
    "Wrong shipping address on order, need to update urgently.",
    "2026-01-11",
    "Delivery",
    "High",
    "Logistics",
    "Open",
  ],
  [
    "FZ-1049",
    "Feature request: add dark mode to the dashboard.",
    "2026-01-11",
    "Feedback",
    "Low",
    "Support",
    "Open",
  ],
  [
    "FZ-1050",
    "Subscription auto-renewed even though I cancelled.",
    "2026-01-12",
    "Billing",
    "High",
    "Finance",
    "In Progress",
  ],
  [
    "FZ-1051",
    "Delivery ETA has slipped twice, no update from carrier.",
    "2026-01-12",
    "Delivery",
    "Medium",
    "Logistics",
    "In Progress",
  ],
  [
    "FZ-1052",
    "Team member cannot access shared workspace.",
    "2026-01-12",
    "Access",
    "Medium",
    "Support",
    "Open",
  ],
  [
    "FZ-1053",
    "Discount code from newsletter is showing as invalid.",
    "2026-01-13",
    "Billing",
    "Low",
    "Finance",
    "Resolved",
  ],
];

function computeAnalytics() {
  const total = _tickets.length;
  const open = _tickets.filter((t) => t[6] === "Open").length;
  const inProgress = _tickets.filter((t) => t[6] === "In Progress").length;
  const resolved = _tickets.filter((t) => t[6] === "Resolved").length;

  const high = _tickets.filter((t) => t[4] === "High").length;

  const finance = _tickets.filter((t) => t[5] === "Finance").length;
  const support = _tickets.filter((t) => t[5] === "Support").length;
  const logistics = _tickets.filter((t) => t[5] === "Logistics").length;

  return {
    total_tickets: total,
    open_tickets: open,
    in_progress_tickets: inProgress,
    resolved_tickets: resolved,
    high_priority: high,
    finance_tickets: finance,
    support_tickets: support,
    logistics_tickets: logistics,
  };
}

const _history = {};

function seedHistory(id) {
  if (_history[id]) return;

  _history[id] = [
    ["Created", "2026-01-08 09:14"],
    ["Assigned to team lead", "2026-01-08 10:02"],
    ["First response sent", "2026-01-08 11:30"],
  ];
}

export const mockData = {
  get tickets() {
    return _tickets;
  },

  get analytics() {
    return computeAnalytics();
  },

  getTicket(id) {
    const t = _tickets.find((x) => x[0] === id) || _tickets[0];

    return {
      id: t[0],
      complaint: t[1],
      created_at: t[2],
      category: t[3],
      priority: t[4],
      department: t[5],
      status: t[6],
    };
  },

  getSummary(id) {
    const t = this.getTicket(id);

    return `Customer reports "${t.complaint}" — categorised as ${t.category} (${t.priority} priority). Routed to ${t.department}. Recommend acknowledgement within SLA and root-cause review.`;
  },

  getResolution() {
    return [
      "Acknowledge the ticket and confirm receipt to the customer within 1 hour.",
      "Verify account details and reproduce the reported issue in a staging environment.",
      "Coordinate with the responsible department to draft a resolution plan.",
      "Communicate ETA and workaround to the customer.",
      "Deploy the fix and confirm outcome with the customer before closing.",
    ];
  },

  getHistory(id) {
    seedHistory(id);
    return _history[id];
  },

  updateStatus(id, status) {
    const idx = _tickets.findIndex((x) => x[0] === id);

    if (idx > -1) {
      _tickets[idx][6] = status;
    }

    seedHistory(id);

    const ts = new Date()
      .toISOString()
      .slice(0, 16)
      .replace("T", " ");

    _history[id].push([`Status → ${status}`, ts]);
  },

  createFromComplaint(msg) {
    const nextId = "FZ-" + (1051 + _tickets.length + 1);

    const cat = /invoice|charge|refund|billing/i.test(msg)
      ? "Billing"
      : /deliver|ship|package|carrier/i.test(msg)
      ? "Delivery"
      : /bug|crash|error|broken/i.test(msg)
      ? "Bug"
      : "General";

    const dept =
      cat === "Billing"
        ? "Finance"
        : cat === "Delivery"
        ? "Logistics"
        : "Support";

    const priority = /urgent|asap|immediately|refund|charge/i.test(msg)
      ? "High"
      : "Medium";

    const today = new Date().toISOString().slice(0, 10);

    _tickets.unshift([
      nextId,
      msg,
      today,
      cat,
      priority,
      dept,
      "Open",
    ]);

    return {
      id: nextId,
      category: cat,
      department: dept,
      priority,
    };
  },
};