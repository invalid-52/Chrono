import React from 'react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-privacy-badge">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Runs entirely in your browser. Your timestamps never leave your device.</span>
        </div>

        <div className="footer-links-row">
          <span>CHRONO</span>
          <span className="footer-dot">·</span>
          <span>Client-side</span>
          <span className="footer-dot">·</span>
          <span>Zero Telemetry</span>
          <span className="footer-dot">·</span>
          <span className="crafted-by">
            Crafted by <strong>RHLIVERSE</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
