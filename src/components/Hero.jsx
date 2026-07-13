import { useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [inputValue, setInputValue] = useState("");

  const handleScan = () => {
    if (inputValue.trim()) {
      // Trigger scan action
      window.dispatchEvent(
        new CustomEvent("startScan", { detail: { target: inputValue } })
      );
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleScan();
    }
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-glow"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Advanced Cybersecurity Scanning
            <span className="hero-highlight"> Made Simple</span>
          </h1>

          <p className="hero-subtitle">
            AIIGr detects vulnerabilities across websites, APIs, servers, and
            cloud infrastructure in seconds. Get actionable remediation steps
            instantly.
          </p>

          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span>Instant Scanning</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔍</span>
              <span>Comprehensive Coverage</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>Actionable Reports</span>
            </div>
          </div>
        </div>

        <div className="hero-cta">
          <h2>Start Your Security Scan</h2>
          <p>Enter a target to begin scanning for vulnerabilities</p>

          <div className="scan-input-group">
            <input
              type="text"
              placeholder="https://example.com"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="scan-input"
            />
            <button
              onClick={handleScan}
              disabled={!inputValue.trim()}
              className="scan-button"
            >
              Scan Now
            </button>
          </div>

          <p className="hero-hint">
            Scan your website, API, or server for security vulnerabilities
          </p>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <h3>1000+</h3>
          <p>Scans Completed</p>
        </div>
        <div className="stat">
          <h3>50ms</h3>
          <p>Avg Scan Time</p>
        </div>
        <div className="stat">
          <h3>99.9%</h3>
          <p>Uptime</p>
        </div>
      </div>
    </section>
  );
}
