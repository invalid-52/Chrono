import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  MAJOR_TIMEZONES,
  getAllSupportedTimezones,
  getLocalTimezone,
  getTimezoneOffset,
} from '../utils/timezone.js';

export function TimezoneSelector({ selectedTimezone, onSelectTimezone }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(0);

  const popoverRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const localTz = useMemo(() => getLocalTimezone(), []);
  const allTimezones = useMemo(() => getAllSupportedTimezones(), []);

  // Quick preset pills
  const presetPills = [
    { value: localTz, label: 'Local' },
    { value: 'UTC', label: 'UTC' },
    { value: 'Asia/Kolkata', label: 'Kolkata' },
    { value: 'America/New_York', label: 'New York' },
    { value: 'Europe/London', label: 'London' },
    { value: 'Asia/Tokyo', label: 'Tokyo' },
    { value: 'Europe/Paris', label: 'Paris' },
    { value: 'Asia/Singapore', label: 'Singapore' },
    { value: 'America/Los_Angeles', label: 'Los Angeles' },
    { value: 'Asia/Dubai', label: 'Dubai' },
    { value: 'Australia/Sydney', label: 'Sydney' },
  ];

  // Filtered timezone list for search dropdown
  const filteredTimezones = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      return allTimezones.slice(0, 100);
    }
    return allTimezones
      .filter((tz) => tz.toLowerCase().includes(q))
      .slice(0, 80);
  }, [allTimezones, searchQuery]);

  // Handle outside click to close popover
  useEffect(() => {
    function handleClickOutside(e) {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // focus input when opened
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((prev) => Math.min(prev + 1, filteredTimezones.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredTimezones[highlightIndex]) {
        onSelectTimezone(filteredTimezones[highlightIndex]);
        setIsOpen(false);
        setSearchQuery('');
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const currentOffset = getTimezoneOffset(selectedTimezone);

  return (
    <div className="timezone-control-bar" ref={popoverRef}>
      <div className="tz-main-row">
        <span className="tz-title-label">Timezone:</span>

        {/* Selected Timezone Trigger Button */}
        <button
          type="button"
          className="btn-tz-trigger"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          title="Change timezone or search all IANA zones"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          <span className="tz-name-display">{selectedTimezone}</span>
          {currentOffset && <span className="tz-offset-tag">{currentOffset}</span>}
          <svg className={`tz-arrow${isOpen ? ' open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* Preset Pills */}
      <div className="tz-preset-pills-row" role="group" aria-label="Quick timezone presets">
        {presetPills.map((p) => {
          const isSelected = selectedTimezone === p.value;
          return (
            <button
              key={p.value + p.label}
              type="button"
              className={`preset-pill${isSelected ? ' is-active' : ''}`}
              onClick={() => onSelectTimezone(p.value)}
              title={`${p.value} (${getTimezoneOffset(p.value)})`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Searchable Dropdown Popover */}
      {isOpen && (
        <div className="tz-dropdown-popover" role="dialog" aria-label="Search timezones">
          <div className="tz-search-input-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              className="tz-search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setHighlightIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search IANA timezone (e.g. Kolkata, London, Tokyo, New York)..."
              autoComplete="off"
              spellCheck={false}
            />
            {searchQuery && (
              <button
                type="button"
                className="btn-clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <ul
            ref={listRef}
            className="tz-results-list"
            role="listbox"
            tabIndex={-1}
            aria-label="Available timezones"
          >
            {filteredTimezones.length === 0 ? (
              <li className="tz-empty-state">No matching timezones found</li>
            ) : (
              filteredTimezones.map((tz, idx) => {
                const isSelected = selectedTimezone === tz;
                const isHighlighted = highlightIndex === idx;
                const offset = getTimezoneOffset(tz);

                return (
                  <li
                    key={tz}
                    role="option"
                    aria-selected={isSelected}
                    className={`tz-list-item${isSelected ? ' selected' : ''}${isHighlighted ? ' highlighted' : ''}`}
                    onClick={() => {
                      onSelectTimezone(tz);
                      setIsOpen(false);
                      setSearchQuery('');
                    }}
                    onMouseEnter={() => setHighlightIndex(idx)}
                  >
                    <span className="tz-item-name">{tz}</span>
                    {offset && <span className="tz-item-offset">{offset}</span>}
                  </li>
                );
              })
            )}
          </ul>

          <div className="tz-dropdown-footer">
            <span>Press <strong>Enter</strong> to select · <strong>Esc</strong> to close</span>
          </div>
        </div>
      )}
    </div>
  );
}
