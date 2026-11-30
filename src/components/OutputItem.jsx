import React from 'react';

export function OutputItem({
  label,
  value,
  copyKey,
  copiedKey,
  onCopy,
  accent = false,
  badge = null,
  description = null,
}) {
  const isCopied = copiedKey === copyKey;

  return (
    <div className={`output-item-card${accent ? ' accent-card' : ''}`}>
      <div className="output-item-header">
        <div className="output-item-title-group">
          <span className="output-item-label">{label}</span>
          {badge && <span className="output-item-badge">{badge}</span>}
        </div>

        <button
          type="button"
          className={`btn-copy-action${isCopied ? ' is-copied' : ''}`}
          onClick={() => onCopy(copyKey, value)}
          title={`Copy ${label} to clipboard`}
          aria-label={`Copy ${label}: ${value}`}
        >
          {isCopied ? (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Copied ✓</span>
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="output-item-body">
        <span className={`output-item-value${accent ? ' text-accent' : ''}`} tabIndex={0}>
          {value || '—'}
        </span>
        {description && <span className="output-item-desc">{description}</span>}
      </div>
    </div>
  );
}
