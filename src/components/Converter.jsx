import React from 'react';
import { TimestampInput } from './TimestampInput.jsx';
import { DateTimeInput } from './DateTimeInput.jsx';
import { TimezoneSelector } from './TimezoneSelector.jsx';
import { OutputGrid } from './OutputGrid.jsx';
import { WorldClock } from './WorldClock.jsx';
import { QuickPresets } from './QuickPresets.jsx';

export function Converter({
  activeDirection,
  onSwapDirection,
  unixInput,
  onUnixChange,
  dateInput,
  onDateChange,
  timezone,
  onSelectTimezone,
  unitPreference,
  onUnitPreferenceChange,
  onSetNow,
  parsedState,
  copiedKey,
  onCopy,
}) {
  const {
    date,
    unixSeconds,
    unixMs,
    unixError,
    dateError,
    hasValidResult,
  } = parsedState;

  const exampleTimestamp = '1756895400';

  return (
    <div className="converter-workspace">
      {/* Central Card */}
      <div className="converter-main-card">
        {/* Timezone Selector Header */}
        <div className="converter-card-header">
          <TimezoneSelector
            selectedTimezone={timezone}
            onSelectTimezone={onSelectTimezone}
          />
        </div>

        {/* Dual Direction Input Panels */}
        <div className="converter-inputs-area">
          {/* UNIX Input Side */}
          <div className={`direction-panel${activeDirection === 'unix' ? ' active-direction' : ''}`}>
            <TimestampInput
              value={unixInput}
              onChange={onUnixChange}
              onNow={onSetNow}
              unitPreference={unitPreference}
              onUnitPreferenceChange={onUnitPreferenceChange}
              error={unixError}
              isActiveSource={activeDirection === 'unix'}
            />
          </div>

          {/* Swap Divider & Button */}
          <div className="direction-swap-divider">
            <div className="swap-rule" />
            <button
              type="button"
              className="btn-swap-direction"
              onClick={onSwapDirection}
              title={`Switch conversion direction: currently ${
                activeDirection === 'unix' ? 'UNIX → Date' : 'Date → UNIX'
              }`}
              aria-label="Swap conversion direction"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="7 10 12 5 17 10" />
                <polyline points="17 14 12 19 7 14" />
                <line x1="12" y1="5" x2="12" y2="19" />
              </svg>
            </button>
            <div className="swap-rule" />
          </div>

          {/* Date & Time Input Side */}
          <div className={`direction-panel${activeDirection === 'date' ? ' active-direction' : ''}`}>
            <DateTimeInput
              value={dateInput}
              onChange={onDateChange}
              onNow={onSetNow}
              timezone={timezone}
              error={dateError}
              isActiveSource={activeDirection === 'date'}
            />
          </div>
        </div>

        {/* Developer Presets Bar */}
        <div className="converter-card-footer">
          <QuickPresets onSelectPreset={onUnixChange} timezone={timezone} />
        </div>
      </div>

      {/* Output Results Section or Empty State */}
      {hasValidResult && date ? (
        <>
          <OutputGrid
            date={date}
            unixSeconds={unixSeconds}
            unixMs={unixMs}
            timezone={timezone}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />

          <WorldClock date={date} />
        </>
      ) : (
        <div className="empty-state-card">
          <div className="empty-state-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 14 14" />
            </svg>
          </div>
          <h3 className="empty-state-title">Ready to convert</h3>
          <p className="empty-state-text">
            Paste a UNIX timestamp or enter a date to see instant conversions across ISO 8601, UTC, and world timezones.
          </p>
          <div className="empty-state-action">
            <span>Try example:</span>
            <button
              type="button"
              className="btn-example-pill"
              onClick={() => onUnixChange(exampleTimestamp)}
            >
              {exampleTimestamp} (Sep 3, 2025)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
