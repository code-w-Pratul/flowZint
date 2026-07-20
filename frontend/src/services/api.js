import axios from "axios";
import { mockData } from "../data/mockData";

const BASE_URL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  "http://127.0.0.1:5005";

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 6000,
  headers: {
    "Content-Type": "application/json",
  },
});

function matchMock(config) {
  const url = (config.url || "").split("?")[0];
  const method = (config.method || "get").toLowerCase();

  if (method === "get" && url === "/tickets") {
    return mockData.tickets;
  }

  if (method === "get" && url === "/analytics") {
    return mockData.analytics;
  }

  if (method === "get" && url.startsWith("/search")) {
    const q = (config.url.split("q=")[1] || "").toLowerCase();

    if (!q) return mockData.tickets;

    return mockData.tickets.filter((ticket) =>
      ticket.some((value) =>
        String(value).toLowerCase().includes(q)
      )
    );
  }

  const detail = url.match(/^\/ticket\/([^/]+)$/);
  if (method === "get" && detail) {
    return mockData.getTicket(detail[1]);
  }

  const summary = url.match(/^\/ticket\/([^/]+)\/summary$/);
  if (method === "get" && summary) {
    return {
      summary: mockData.getSummary(summary[1]),
    };
  }

  const resolution = url.match(/^\/ticket\/([^/]+)\/resolution$/);
  if (method === "get" && resolution) {
    return {
      steps: mockData.getResolution(resolution[1]),
    };
  }

  const history = url.match(/^\/ticket\/([^/]+)\/history$/);
  if (method === "get" && history) {
    return mockData.getHistory(history[1]);
  }

  const status = url.match(/^\/ticket\/([^/]+)\/status$/);
  if (method === "put" && status) {
    const body =
      typeof config.data === "string"
        ? JSON.parse(config.data)
        : config.data || {};

    mockData.updateStatus(status[1], body.status);

    return { ok: true };
  }

  if (method === "post" && url === "/analyze") {
    const body =
      typeof config.data === "string"
        ? JSON.parse(config.data)
        : config.data || {};

    return mockData.createFromComplaint(body.message || "");
  }

  return null;
}

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      const mock = matchMock(error.config || {});

      if (mock !== null) {
        return Promise.resolve({
          data: mock,
          status: 200,
          mocked: true,
        });
      }
    }

    return Promise.reject(error);
  }
);

export default API;