// src/api.js
// AIIGr Frontend → Backend API Connector
// Replace BASE_URL with your Cloudflare Tunnel URL

export const BASE_URL = "https://overall-stayed-remains-sustained.trycloudflare.com";

// Unified Scan
export async function unifiedScan(target) {
  const res = await fetch(`${BASE_URL}/scan/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target }),
  });

  return res.json();
}

// Tier Scan
export async function tierScan(email, domain, tier) {
  const res = await fetch(`${BASE_URL}/run-scan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, domain, tier }),
  });

  return res.json();
}

// Health Check
export async function healthCheck() {
  const res = await fetch(`${BASE_URL}/health`);
  return res.json();
}
