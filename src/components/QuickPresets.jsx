import React from 'react';
import { formatForDatetimeInput } from '../utils/timezone.js';

export function QuickPresets({ onSelectPreset, timezone }) {
  const getPresetTimestamps = () => {
    const now = new Date();
    const nowInTzStr = formatForDatetimeInput(now, timezone);
    const datePrefix = nowInTzStr ? nowInTzStr.slice(0, 10) : `${now.getFullYear()}-01-01`;

    return [
      {
        label: 'Unix Epoch',
        value: '0',
        hint: '1970-01-01 00:00:00 UTC',
      },
      {
        label: '1 Billion',
        value: '1000000000',
        hint: '2001-09-09 01:46:40 UTC',
      },
      {
        label: '2 Billion',
        value: '2000000000',
        hint: '2033-05-18 03:33:20 UTC',
      },
      {
        label: 'Y2K38 (32-bit max)',
        value: '2147483647',
        hint: '2038-01-19 03:14:07 UTC',
      },
    ];
  };

  const presets = getPresetTimestamps();

  return (
    <div className="quick-presets-bar">
      <span className="presets-label">Developer Presets:</span>
      <div className="presets-list">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            className="btn-quick-preset"
            onClick={() => onSelectPreset(p.value)}
            title={`${p.label}: ${p.hint}`}
          >
            <span>{p.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
