// src/Scan.jsx

import { useState } from "react";
import { unifiedScan, tierScan } from "./api";

export default function Scan() {
  const [target, setTarget] = useState("https://example.com");
  const [email, setEmail] = useState("test@example.com");
  const [domain, setDomain] = useState("example.com");
  const [tier, setTier] = useState("basic");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUnifiedScan = async () => {
    try {
      setLoading(true);
      setResult(null);
      const res = await unifiedScan(target);
      setResult(res);
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleTierScan = async () => {
    try {
      setLoading(true);
      setResult(null);
      const res = await tierScan(email, domain, tier);
      setResult(res);
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>AIIGr Scan Console</h1>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Unified Scan</h2>
        <input
          style={{ width: "100%", marginBottom: "0.5rem" }}
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="https://example.com"
        />
        <button onClick={handleUnifiedScan} disabled={loading}>
          {loading ? "Scanning..." : "Run Unified Scan"}
        </button>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Tier Scan</h2>
        <input
          style={{ width: "100%", marginBottom: "0.5rem" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
        />
        <input
          style={{ width: "100%", marginBottom: "0.5rem" }}
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example.com"
        />
        <select
          style={{ width: "100%", marginBottom: "0.5rem" }}
          value={tier}
          onChange={(e) => setTier(e.target.value)}
        >
          <option value="basic">Basic</option>
          <option value="advanced">Advanced</option>
          <option value="enterprise">Enterprise</option>
        </select>
        <button onClick={handleTierScan} disabled={loading}>
          {loading ? "Scanning..." : "Run Tier Scan"}
        </button>
      </section>

      <section>
        <h2>Result</h2>
        <pre
          style={{
            background: "#111",
            color: "#0f0",
            padding: "1rem",
            borderRadius: "8px",
            maxHeight: "300px",
            overflow: "auto",
          }}
        >
          {result ? JSON.stringify(result, null, 2) : "No result yet."}
        </pre>
      </section>
    </div>
  );
}
