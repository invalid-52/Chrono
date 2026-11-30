import React from 'react';
import { formatForDatetimeInput } from '../utils/timezone.js';

export function DateTimeInput({
  value,
  onChange,
  onNow,
  timezone,
  error,
  isActiveSource,
}) {
  const handlePreset = (type) => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');

    // Get current Y-M-D in selected timezone
    const nowInTzStr = formatForDatetimeInput(now, timezone);
    const datePart = nowInTzStr ? nowInTzStr.slice(0, 10) : `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

    if (type === 'start') {
      onChange(`${datePart}T00:00:00`);
    } else if (type === 'end') {
      onChange(`${datePart}T23:59:59`);
    } else if (type === 'now') {
      onNow();
    }
  };

  return (
    <div className={`input-section-card${isActiveSource ? ' is-active' : ''}`}>
      <div className="input-section-header">
        <div className="section-title-wrap">
          <label htmlFor="datetime-picker-input" className="input-section-title">
            Date & Time
          </label>
          <span className="input-tz-indicator">
            In timezone: <strong>{timezone}</strong>
          </span>
        </div>

        <div className="date-quick-presets">
          <button
            type="button"
            className="btn-preset-pill"
            onClick={() => handlePreset('start')}
            title="Set to 00:00:00 start of day"
          >
            Start of Day
          </button>
          <button
            type="button"
            className="btn-preset-pill"
            onClick={() => handlePreset('end')}
            title="Set to 23:59:59 end of day"
          >
            End of Day
          </button>
        </div>
      </div>

      <div className="input-field-wrapper">
        <input
          id="datetime-picker-input"
          type="datetime-local"
          step="1"
          className={`text-input date-input-field${error ? ' has-error' : ''}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'date-error-message' : undefined}
        />

        <div className="input-affix-actions">
          {value && (
            <button
              type="button"
              className="btn-affix"
              onClick={() => onChange('')}
              title="Clear date input"
              aria-label="Clear date and time input"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className="btn-now-compact"
            onClick={onNow}
            title="Load current date and time"
            aria-label="Set to current date and time"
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
        <div id="date-error-message" className="input-inline-error" role="alert">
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
