import React from 'react';
import { detectTimestampUnit } from '../utils/timestamp.js';

export function TimestampInput({
  value,
  onChange,
  onNow,
  unitPreference,
  onUnitPreferenceChange,
  error,
  isActiveSource,
}) {
  const detection = detectTimestampUnit(value);

  const handlePaste = async () => {
    try {
      if (navigator.clipboard) {
        const text = await navigator.clipboard.readText();
        if (text) {
          onChange(text.trim());
        }
      }
    } catch {
      // Ignore paste failure if permission denied
    }
  };

  return (
    <div className={`input-section-card${isActiveSource ? ' is-active' : ''}`}>
      <div className="input-section-header">
        <div className="section-title-wrap">
          <label htmlFor="unix-timestamp-input" className="input-section-title">
            UNIX Timestamp
          </label>
          {value.trim() && (
            <span className="unit-detected-badge" title={`Detected ${detection.digits} digits`}>
              {unitPreference === 'auto' ? (
                <>
                  <span className="badge-dot" />
                  Detected: <strong>{detection.label}</strong>
                </>
              ) : (
                <>
                  <span className="badge-dot manual" />
                  Manual: <strong>{unitPreference === 'seconds' ? 'Seconds (s)' : 'Milliseconds (ms)'}</strong>
                </>
              )}
            </span>
          )}
        </div>

        {/* Unit Selector */}
        <div className="unit-toggle-group" role="radiogroup" aria-label="Timestamp unit preference">
          <button
            type="button"
            className={`unit-toggle-btn${unitPreference === 'auto' ? ' active' : ''}`}
            onClick={() => onUnitPreferenceChange('auto')}
            role="radio"
            aria-checked={unitPreference === 'auto'}
            title="Automatically detect seconds or milliseconds"
          >
            Auto
          </button>
          <button
            type="button"
            className={`unit-toggle-btn${unitPreference === 'seconds' ? ' active' : ''}`}
            onClick={() => onUnitPreferenceChange('seconds')}
            role="radio"
            aria-checked={unitPreference === 'seconds'}
            title="Interpret input as seconds"
          >
            Seconds (s)
          </button>
          <button
            type="button"
            className={`unit-toggle-btn${unitPreference === 'milliseconds' ? ' active' : ''}`}
            onClick={() => onUnitPreferenceChange('milliseconds')}
            role="radio"
            aria-checked={unitPreference === 'milliseconds'}
            title="Interpret input as milliseconds"
          >
            Milliseconds (ms)
          </button>
        </div>
      </div>

      <div className="input-field-wrapper">
        <input
          id="unix-timestamp-input"
          type="text"
          className={`text-input mono-input${error ? ' has-error' : ''}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. 1756895400 (or paste milliseconds / negative)"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'unix-error-message' : undefined}
        />

        <div className="input-affix-actions">
          {value ? (
            <button
              type="button"
              className="btn-affix"
              onClick={() => onChange('')}
              title="Clear input"
              aria-label="Clear UNIX timestamp input"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              className="btn-affix"
              onClick={handlePaste}
              title="Paste from clipboard"
              aria-label="Paste timestamp from clipboard"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              </svg>
              <span>Paste</span>
            </button>
          )}

          <button
            type="button"
            className="btn-now-compact"
            onClick={onNow}
            title="Load current UNIX timestamp"
            aria-label="Set input to current UNIX timestamp"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Now</span>
          </button>
        </div>
      </div>

      {error && (
        <div id="unix-error-message" className="input-inline-error" role="alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
