import { useState } from "react";

function App() {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const API = "http://localhost:8000";

  const scan = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`${API}/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h1>AIIGr Web Security Scanner</h1>

      <input
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="https://example.com"
        style={{ width: "60%", padding: 8 }}
      />

      <button
        onClick={scan}
        disabled={loading || !target}
        style={{ marginLeft: 10 }}
      >
        {loading ? "Scanning..." : "Scan"}
      </button>

      {error && <div style={{ color: "red", marginTop: 10 }}>Error: {error}</div>}

      {result && (
        <pre style={{ marginTop: 20, background: "#111", color: "#0f0", padding: 10 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;
