export default function Scan() {
  const runScan = async () => {
    const r = await fetch("https://your-backend/unified_scan");
    const d = await r.json();
    console.log(d);
  };

  return <button onClick={runScan}>Run Unified Scan</button>;
}
