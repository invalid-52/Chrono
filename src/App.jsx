import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './styles.css';

import { Header } from './components/Header.jsx';
import { LiveClock } from './components/LiveClock.jsx';
import { Converter } from './components/Converter.jsx';
import { Footer } from './components/Footer.jsx';

import { parseUnixTimestamp } from './utils/timestamp.js';
import {
  getLocalTimezone,
  parseDateTimeInTimezone,
  formatForDatetimeInput,
} from './utils/timezone.js';
import { useClipboard } from './hooks/useClipboard.js';

export default function App() {
  const localTz = useMemo(() => getLocalTimezone(), []);

  // Primary Workspace State
  const [unixInput, setUnixInput] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [timezone, setTimezone] = useState(localTz);
  const [activeDirection, setActiveDirection] = useState('unix'); // 'unix' | 'date'
  const [unitPreference, setUnitPreference] = useState('auto'); // 'auto' | 'seconds' | 'milliseconds'
  const [shareCopied, setShareCopied] = useState(false);

  const { copiedKey, copy } = useClipboard();

  // Read URL query parameters on initial load
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramTimestamp = params.get('t') || params.get('timestamp');
      const paramTz = params.get('tz') || params.get('timezone');

      if (paramTz) {
        setTimezone(paramTz);
      }

      if (paramTimestamp) {
        setUnixInput(paramTimestamp);
        setActiveDirection('unix');
      }
    } catch {
      // Ignore URL parsing errors
    }
  }, []);

  // Keyboard shortcut: Escape to clear
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && (unixInput || dateInput)) {
        // Clear if not in modal
        setUnixInput('');
        setDateInput('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unixInput, dateInput]);

  // Handle UNIX change
  const handleUnixChange = useCallback((val) => {
    setUnixInput(val);
    setActiveDirection('unix');
  }, []);

  // Handle Date change
  const handleDateChange = useCallback((val) => {
    setDateInput(val);
    setActiveDirection('date');
  }, []);

  // Handle "Use Now" action
  const handleSetNow = useCallback(
    (seconds) => {
      const nowSec = seconds || Math.floor(Date.now() / 1000);
      setUnixInput(String(nowSec));
      setActiveDirection('unix');
    },
    []
  );

  // Compute parsed state depending on active direction
  const parsedState = useMemo(() => {
    if (activeDirection === 'unix') {
      if (!unixInput.trim()) {
        return {
          date: null,
          unixSeconds: null,
          unixMs: null,
          unixError: null,
          dateError: null,
          hasValidResult: false,
        };
      }

      const res = parseUnixTimestamp(unixInput, unitPreference);
      if (!res.valid) {
        return {
          date: null,
          unixSeconds: null,
          unixMs: null,
          unixError: res.error,
          dateError: null,
          hasValidResult: false,
        };
      }

      return {
        date: res.date,
        unixSeconds: res.unixSeconds,
        unixMs: res.unixMs,
        unixError: null,
        dateError: null,
        hasValidResult: true,
      };
    } else {
      // 'date' direction
      if (!dateInput.trim()) {
        return {
          date: null,
          unixSeconds: null,
          unixMs: null,
          unixError: null,
          dateError: null,
          hasValidResult: false,
        };
      }

      const parsedDate = parseDateTimeInTimezone(dateInput, timezone);
      if (!parsedDate || isNaN(parsedDate.getTime())) {
        return {
          date: null,
          unixSeconds: null,
          unixMs: null,
          unixError: null,
          dateError: 'Invalid date or time format. Please check month and day values.',
          hasValidResult: false,
        };
      }

      const unixSeconds = Math.floor(parsedDate.getTime() / 1000);
      const unixMs = parsedDate.getTime();

      return {
        date: parsedDate,
        unixSeconds,
        unixMs,
        unixError: null,
        dateError: null,
        hasValidResult: true,
      };
    }
  }, [activeDirection, unixInput, dateInput, unitPreference, timezone]);

  // Handle Swap Direction
  const handleSwapDirection = useCallback(() => {
    if (activeDirection === 'unix') {
      if (parsedState.date) {
        const formattedLocal = formatForDatetimeInput(parsedState.date, timezone);
        setDateInput(formattedLocal);
      }
      setActiveDirection('date');
    } else {
      if (parsedState.unixSeconds !== null) {
        setUnixInput(String(parsedState.unixSeconds));
      }
      setActiveDirection('unix');
    }
  }, [activeDirection, parsedState, timezone]);

  // Handle Clear All
  const handleClear = useCallback(() => {
    setUnixInput('');
    setDateInput('');
    setActiveDirection('unix');
  }, []);

  // Handle Share Link
  const handleShare = useCallback(() => {
    const tsToShare =
      parsedState.unixSeconds !== null
        ? parsedState.unixSeconds
        : Math.floor(Date.now() / 1000);

    const url = new URL(window.location.href);
    url.searchParams.set('t', String(tsToShare));
    url.searchParams.set('tz', timezone);

    copy('share-link', url.toString());
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  }, [parsedState.unixSeconds, timezone, copy]);

  return (
    <div className="app-root">
      {/* Header */}
      <Header
        onClear={handleClear}
        onShare={handleShare}
        shareCopied={shareCopied}
      />

      {/* Main Content Layout */}
      <main className="main-content-layout">
        {/* Subtle Live Clock */}
        <LiveClock
          onUseNow={handleSetNow}
          selectedTimezone={timezone}
        />

        {/* Central Converter */}
        <Converter
          activeDirection={activeDirection}
          onSwapDirection={handleSwapDirection}
          unixInput={unixInput}
          onUnixChange={handleUnixChange}
          dateInput={dateInput}
          onDateChange={handleDateChange}
          timezone={timezone}
          onSelectTimezone={setTimezone}
          unitPreference={unitPreference}
          onUnitPreferenceChange={setUnitPreference}
          onSetNow={handleSetNow}
          parsedState={parsedState}
          copiedKey={copiedKey}
          onCopy={copy}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
