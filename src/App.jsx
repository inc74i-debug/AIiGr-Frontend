import { useState } from "react";

function App() {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [targetsText, setTargetsText] = useState("");
  const [batchResult, setBatchResult] = useState(null);

  // Cloudflare Tunnel backend URL
  const API = "https://randomstring.trycloudflare.com";

  // Single Scan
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

  // Batch Scan
  const handleBatchScan = async () => {
    const targets = targetsText
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);

    setLoading(true);
    setError(null);
    setBatchResult(null);

    try {
      const res = await fetch(`${API}/scan/batch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": "AIIGr-SECRET",
        },
        body: JSON.stringify({ targets }),
      });

      if (!res.ok) throw new Error("Batch scan failed");

      const data = await res.json();
      setBatchResult(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  // PDF Download
  const downloadPDF = () => {
    window.open(`${API}/report/pdf?target=${target}`, "_blank");
  };

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>AIIGr Web Security Scanner</h1>

      {/* Single Scan */}
      <div>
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
      </div>

      {/* Batch Scan */}
      <div style={{ marginTop: 40 }}>
        <h3>Batch Scan</h3>

        <textarea
          value={targetsText}
          onChange={(e) => setTargetsText(e.target.value)}
          placeholder="https://site1.com\nhttps://site2.com"
          style={{ width: "60%", height: 120 }}
        />

        <button
          onClick={handleBatchScan}
          disabled={!targetsText.trim() || loading}
          style={{ marginLeft: 10 }}
        >
          Batch Scan
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Scanning...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Single Scan Result */}
      {result && (
        <pre style={{ marginTop: 20 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}

      {/* Batch Scan Result */}
      {batchResult && (
        <pre style={{ marginTop: 20 }}>
          {JSON.stringify(batchResult, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;
