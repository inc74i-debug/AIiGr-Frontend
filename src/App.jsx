import { useState } from "react";

function App() {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [targetsText, setTargetsText] = useState("");
  const [batchResult, setBatchResult] = useState(null);

  const [adminStats, setAdminStats] = useState(null);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState(null);

  const [progress, setProgress] = useState([]);

  const [plan, setPlan] = useState("free");

  const API = "https://randomstring.trycloudflare.com";

  const scan = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`${API}/scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": "AIIGr-SECRET",
        },
        body: JSON.stringify({ target }),
      });

      if (!res.ok) throw new Error("Scan failed");

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  const handleBatchScan = async () => {
    const targets = targetsText
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);

    const res = await fetch(`${API}/scan/batch`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": "AIIGr-SECRET",
      },
      body: JSON.stringify({ targets, plan }),
    });

    const data = await res.json();
    setBatchResult(data);
  };

  const downloadPDF = () => {
    window.open(`${API}/report/pdf?target=${target}`, "_blank");
  };

  const loadAdminStats = async () => {
    setAdminLoading(true);
    setAdminError(null);
    setAdminStats(null);

    try {
      const res = await fetch(`${API}/admin/stats`, {
        headers: { "X-API-Key": "AIIGr-SECRET" },
      });

      if (!res.ok) throw new Error("Failed to load admin stats");

      const data = await res.json();
      setAdminStats(data);
    } catch (err) {
      setAdminError(err.message);
    }

    setAdminLoading(false);
  };

  const startRealtimeScan = () => {
    setProgress([]);
    const ws = new WebSocket(API.replace("https://", "wss://") + "/ws/scan");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setProgress((prev) => [...prev, data]);
    };

    ws.onclose = () => {
      setProgress((prev) => [...prev, { done: true, message: "Scan complete" }]);
    };
  };

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>AIIGr Web Security Scanner</h1>

      <input
        type="text"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="https://example.com"
        style={{ width: "60%", padding: 10 }}
      />

      <button
        onClick={scan}
        disabled={!target || loading}
        style={{ marginLeft: 10 }}
      >
        Scan
      </button>

      <button
        onClick={downloadPDF}
        disabled={!target}
        style={{ marginLeft: 10 }}
      >
        Download PDF
      </button>

      <div style={{ marginTop: 40 }}>
        <h3>Batch Scan</h3>

        <textarea
          value={targetsText}
          onChange={(e) => setTargetsText(e.target.value)}
          placeholder="https://site1.com\nhttps://site2.com"
          style={{ width: "60%", height: 120 }}
        />

        <div style={{ marginTop: 20 }}>
          <label>Select Plan: </label>
          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            style={{ padding: 10, marginLeft: 10 }}
          >
            <option value="free">Free (max 5 targets)</option>
            <option value="pro">Pro (max 50 targets)</option>
            <option value="enterprise">Enterprise (max 500 targets)</option>
          </select>
        </div>

        <button
          onClick={handleBatchScan}
          disabled={!targetsText.trim()}
          style={{ marginTop: 20 }}
        >
          Batch Scan
        </button>

        {batchResult && (
          <pre style={{ marginTop: 20 }}>
            {JSON.stringify(batchResult, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ marginTop: 40 }}>
        <h3>Real-time Scan Progress</h3>
        <button onClick={startRealtimeScan}>Start Real-time Scan</button>
        <ul>
          {progress.map((p, idx) => (
            <li key={idx}>{p.message || JSON.stringify(p)}</li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: 40 }}>
        <h2>AIIGr Admin Dashboard</h2>

        <button
          onClick={loadAdminStats}
          disabled={adminLoading}
          style={{ padding: "10px 20px", marginBottom: 20 }}
        >
          Load Admin Stats
        </button>

        {adminLoading && <p>Loading admin stats...</p>}
        {adminError && <p style={{ color: "red" }}>{adminError}</p>}

        {adminStats && (
          <div
            style={{
              border: "1px solid #ccc",
              padding: 20,
              width: "60%",
              background: "#f9f9f9",
            }}
          >
            <h3>System Overview</h3>
            <p>Total Scans: {adminStats.total_scans}</p>
            <p>High Risk Findings: {adminStats.high_risk}</p>
            <p>Medium Risk Findings: {adminStats.medium_risk}</p>
            <p>Low Risk Findings: {adminStats.low_risk}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
