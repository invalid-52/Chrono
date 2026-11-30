import React from 'react';
import { OutputItem } from './OutputItem.jsx';
import { formatAllDateOutputs } from '../utils/formatting.js';
import { getRelativeTime, getCalendarMeta } from '../utils/timestamp.js';
import { useLiveTime } from '../hooks/useLiveTime.js';

export function OutputGrid({
  date,
  unixSeconds,
  unixMs,
  timezone,
  copiedKey,
  onCopy,
}) {
  const { now } = useLiveTime();

  if (!date || isNaN(date.getTime())) {
    return null;
  }

  const formats = formatAllDateOutputs(date, timezone);
  if (!formats) return null;

  const relativeTime = getRelativeTime(date, now);
  const calendarMeta = getCalendarMeta(date, timezone);

  const isFuture = date.getTime() > now.getTime();

  return (
    <section className="results-section" aria-label="Conversion results">
      {/* Primary Highlight Banner */}
      <div className="result-highlight-banner">
        <div className="highlight-content">
          <div className="highlight-tag-row">
            <span className="badge-tz" title={`Full timezone name: ${formats.tzFullName}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{timezone} ({formats.tzOffset || 'UTC'})</span>
            </span>

            <span className={`badge-relative${isFuture ? ' future' : ' past'}`} title="Relative to current real time">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{relativeTime}</span>
            </span>
          </div>

          <h2 className="highlight-primary-date">
            {formats.selectedTzLong}
          </h2>
        </div>

        <button
          type="button"
          className={`btn-highlight-copy${copiedKey === 'primary-long' ? ' is-copied' : ''}`}
          onClick={() => onCopy('primary-long', formats.selectedTzLong)}
          aria-label="Copy formatted date string"
        >
          {copiedKey === 'primary-long' ? 'Copied ✓' : 'Copy Formatted'}
        </button>
      </div>

      {/* Primary Outputs Grid */}
      <div className="output-grid">
        <OutputItem
          label="UNIX Seconds"
          value={String(unixSeconds)}
          copyKey="unix-sec"
          copiedKey={copiedKey}
          onCopy={onCopy}
          accent
          badge="Epoch (s)"
        />

        <OutputItem
          label="UNIX Milliseconds"
          value={String(unixMs)}
          copyKey="unix-ms"
          copiedKey={copiedKey}
          onCopy={onCopy}
          accent
          badge="Epoch (ms)"
        />

        <OutputItem
          label="ISO 8601 (UTC)"
          value={formats.iso}
          copyKey="iso-8601"
          copiedKey={copiedKey}
          onCopy={onCopy}
          description="Standard ISO format"
        />

        <OutputItem
          label="UTC / RFC 2822"
          value={formats.utc}
          copyKey="rfc-2822"
          copiedKey={copiedKey}
          onCopy={onCopy}
          description="Greenwich Mean Time (GMT)"
        />

        <OutputItem
          label="Local System Time"
          value={formats.localLong}
          copyKey="local-time"
          copiedKey={copiedKey}
          onCopy={onCopy}
          description="Based on your browser's local zone"
        />

        <OutputItem
          label={`Selected Zone (${timezone})`}
          value={formats.selectedTzShort}
          copyKey="selected-tz-short"
          copiedKey={copiedKey}
          onCopy={onCopy}
          description="24-hour YYYY-MM-DD HH:mm:ss"
        />
      </div>

      {/* Calendar Metadata Footer */}
      {calendarMeta && (
        <div className="calendar-meta-bar" aria-label="Calendar properties">
          <div className="meta-item">
            <span className="meta-label">Calendar:</span>
            <span className="meta-val">{calendarMeta.dayOfYear}</span>
          </div>
          <span className="meta-sep" aria-hidden="true">•</span>
          <div className="meta-item">
            <span className="meta-label">Week:</span>
            <span className="meta-val">{calendarMeta.weekNumber}</span>
          </div>
          <span className="meta-sep" aria-hidden="true">•</span>
          <div className="meta-item">
            <span className="meta-label">Year:</span>
            <span className="meta-val">{calendarMeta.leapYear}</span>
          </div>
        </div>
      )}
    </section>
  );
}
