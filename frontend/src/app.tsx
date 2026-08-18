import { useEffect, useState } from "react";
import { api } from "./services/api";

function App() {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    api
      .get("/api/health/")
      .then(() => setStatus("ok"))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold text-slate-800">
          Clinical Learning Analytics Platform
        </h1>
        <p className="text-slate-500">Stage 1 — project foundation</p>
        <p className="text-sm">
          Backend connection:{" "}
          {status === "loading" && <span className="text-slate-400">checking…</span>}
          {status === "ok" && <span className="text-green-600">connected ✓</span>}
          {status === "error" && <span className="text-red-600">not reachable ✗</span>}
        </p>
      </div>
    </div>
  );
}

export default App;