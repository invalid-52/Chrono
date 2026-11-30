import React, { useState, useMemo } from 'react';
import { getTimezoneOffset, getAllSupportedTimezones } from '../utils/timezone.js';

const DEFAULT_WORLD_CLOCKS = [
  'UTC',
  'Asia/Kolkata',
  'America/New_York',
  'Europe/London',
  'Asia/Tokyo',
  'Australia/Sydney',
];

export function WorldClock({ date }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedZones, setSelectedZones] = useState(DEFAULT_WORLD_CLOCKS);
  const [isAdding, setIsAdding] = useState(false);
  const [addSearch, setAddSearch] = useState('');

  const allZones = useMemo(() => getAllSupportedTimezones(), []);

  const availableToAdd = useMemo(() => {
    const q = addSearch.toLowerCase().trim();
    return allZones
      .filter((z) => !selectedZones.includes(z))
      .filter((z) => (q ? z.toLowerCase().includes(q) : true))
      .slice(0, 50);
  }, [allZones, selectedZones, addSearch]);

  const removeZone = (zoneToRemove) => {
    setSelectedZones((prev) => prev.filter((z) => z !== zoneToRemove));
  };

  const addZone = (newZone) => {
    setSelectedZones((prev) => [...prev, newZone]);
    setIsAdding(false);
    setAddSearch('');
  };

  const resetZones = () => {
    setSelectedZones(DEFAULT_WORLD_CLOCKS);
  };

  if (!date || isNaN(date.getTime())) {
    return null;
  }

  return (
    <section className="world-clock-container" aria-label="World Clock comparison">
      <div className="world-clock-header">
        <button
          type="button"
          className="world-clock-toggle-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <div className="toggle-title-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span className="world-clock-title">World Clock Comparison</span>
            <span className="world-clock-count-pill">{selectedZones.length} zones</span>
          </div>

          <svg className={`chevron-icon${isOpen ? ' expanded' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="world-clock-content">
          <div className="world-clock-toolbar">
            <span className="toolbar-hint">Instant comparison across global timezones</span>
            <div className="toolbar-actions">
              <button
                type="button"
                className="btn-toolbar-sm"
                onClick={() => setIsAdding((prev) => !prev)}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Add Timezone</span>
              </button>

              <button
                type="button"
                className="btn-toolbar-sm secondary"
                onClick={resetZones}
                title="Reset to default world timezones"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Add Zone Dropdown */}
          {isAdding && (
            <div className="add-zone-panel">
              <div className="add-zone-search-wrap">
                <input
                  type="text"
                  className="add-zone-input"
                  placeholder="Search timezone to add (e.g. Dubai, Singapore, Berlin)..."
                  value={addSearch}
                  onChange={(e) => setAddSearch(e.target.value)}
                  autoFocus
                />
              </div>
              <ul className="add-zone-list">
                {availableToAdd.length === 0 ? (
                  <li className="empty-add">No matching timezones found</li>
                ) : (
                  availableToAdd.map((tz) => (
                    <li key={tz} className="add-zone-item" onClick={() => addZone(tz)}>
                      <span>{tz}</span>
                      <span className="item-offset">{getTimezoneOffset(tz, date)}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}

          {/* World Clock Cards Grid */}
          <div className="world-clock-grid">
            {selectedZones.map((tz) => {
              let formattedTime = '—';
              let formattedDate = '—';
              let offset = getTimezoneOffset(tz, date);

              try {
                formattedTime = new Intl.DateTimeFormat('en-US', {
                  timeZone: tz,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: true,
                }).format(date);

                formattedDate = new Intl.DateTimeFormat('en-US', {
                  timeZone: tz,
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                }).format(date);
              } catch {
                // Ignore formatting error
              }

              const cityName = tz.split('/').pop().replace(/_/g, ' ');

              return (
                <div key={tz} className="world-clock-item">
                  <div className="wc-item-header">
                    <div className="wc-city-group">
                      <span className="wc-city-name">{cityName}</span>
                      <span className="wc-full-tz">{tz}</span>
                    </div>
                    {selectedZones.length > 1 && (
                      <button
                        type="button"
                        className="btn-wc-remove"
                        onClick={() => removeZone(tz)}
                        title={`Remove ${tz}`}
                        aria-label={`Remove ${tz}`}
                      >
                        ×
                      </button>
                    )}
                  </div>

                  <div className="wc-time-row">
                    <span className="wc-time-val">{formattedTime}</span>
                    <span className="wc-offset-badge">{offset}</span>
                  </div>

                  <div className="wc-date-row">
                    <span>{formattedDate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
