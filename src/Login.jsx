// src/Login.jsx

import { useState } from "react";
import { healthCheck } from "./api";

export default function Login() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    try {
      setLoading(true);
      setStatus(null);
      const res = await healthCheck();
      setStatus(`Backend OK: ${res.status}`);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>AIIGr Backend Connection</h1>
      <button onClick={handleConnect} disabled={loading}>
        {loading ? "Checking..." : "Connect & Check Health"}
      </button>
      {status && <p style={{ marginTop: "1rem" }}>{status}</p>}
    </div>
  );
}
