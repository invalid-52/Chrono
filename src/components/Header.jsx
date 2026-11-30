import React from 'react';

export function Header({ onClear, onShare, shareCopied }) {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="brand-group">
          <div className="brand-logo-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <div className="brand-title-row">
              <h1 className="brand-name">CHRONO</h1>
              <span className="brand-badge">CONVERTER</span>
            </div>
            <p className="brand-tagline">Convert UNIX timestamps and dates instantly.</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`btn-action${shareCopied ? ' success' : ''}`}
            onClick={onShare}
            title="Copy shareable link with current timestamp"
            aria-label="Share current timestamp link"
          >
            {shareCopied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span>Share</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="btn-action"
            onClick={onClear}
            title="Reset and clear all inputs (Esc)"
            aria-label="Clear all inputs"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            <span>Clear</span>
          </button>
        </div>
      </div>
    </header>
  );
}
