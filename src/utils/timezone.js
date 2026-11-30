/**
 * Timezone utilities for CHRONO
 * Native IANA timezone discovery, search, offset formatting, and timezone-aware date parsing.
 */

export const MAJOR_TIMEZONES = [
  { value: 'UTC', label: 'UTC', city: 'Coordinated Universal Time', region: 'Global' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)', city: 'Mumbai, New Delhi', region: 'Asia' },
  { value: 'America/New_York', label: 'America/New_York (EST/EDT)', city: 'New York', region: 'Americas' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)', city: 'London', region: 'Europe' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)', city: 'Tokyo', region: 'Asia' },
  { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)', city: 'Paris, Berlin', region: 'Europe' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT)', city: 'Singapore', region: 'Asia' },
  { value: 'America/Los_Angeles', label: 'America/Los_Angeles (PST/PDT)', city: 'San Francisco, LA', region: 'Americas' },
  { value: 'America/Chicago', label: 'America/Chicago (CST/CDT)', city: 'Chicago, Austin', region: 'Americas' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST)', city: 'Dubai', region: 'Asia' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)', city: 'Sydney, Melbourne', region: 'Oceania' },
  { value: 'Asia/Hong_Kong', label: 'Asia/Hong_Kong (HKT)', city: 'Hong Kong', region: 'Asia' },
  { value: 'Europe/Amsterdam', label: 'Europe/Amsterdam (CET/CEST)', city: 'Amsterdam', region: 'Europe' },
  { value: 'America/Sao_Paulo', label: 'America/Sao_Paulo (BRT)', city: 'São Paulo', region: 'Americas' },
  { value: 'Pacific/Auckland', label: 'Pacific/Auckland (NZST/NZDT)', city: 'Auckland', region: 'Oceania' },
];

/**
 * Gets the resolved system local timezone.
 */
export function getLocalTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

/**
 * Gets the complete list of supported IANA timezones from the browser.
 */
export function getAllSupportedTimezones() {
  if (typeof Intl !== 'undefined' && typeof Intl.supportedValuesOf === 'function') {
    try {
      const allZones = Intl.supportedValuesOf('timeZone');
      return allZones;
    } catch {
      // Fallback
    }
  }
  return MAJOR_TIMEZONES.map(t => t.value);
}

/**
 * Formats a timezone offset string for a given date, e.g. "GMT+5:30", "UTC-04:00", "UTC"
 *
 * @param {string} timeZone
 * @param {Date} [date]
 * @returns {string}
 */
export function getTimezoneOffset(timeZone, date = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    });
    const parts = formatter.formatToParts(date);
    const tzPart = parts.find(p => p.type === 'timeZoneName');
    return tzPart ? tzPart.value : '';
  } catch {
    return '';
  }
}

/**
 * Formats full timezone name, e.g. "India Standard Time" or "Eastern Daylight Time"
 */
export function getTimezoneFullName(timeZone, date = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'long',
    });
    const parts = formatter.formatToParts(date);
    const tzPart = parts.find(p => p.type === 'timeZoneName');
    return tzPart ? tzPart.value : timeZone;
  } catch {
    return timeZone;
  }
}

/**
 * Parses calendar parts formatted in a target timezone back into numeric values.
 */
function getTargetTimezoneParts(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    fractionalSecondDigits: 3,
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = parseInt(p.value, 10);
    }
  }

  // Handle 24:00:00 midnight edge cases if any
  const hour = map.hour === 24 ? 0 : (map.hour || 0);

  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour,
    minute: map.minute || 0,
    second: map.second || 0,
    millisecond: map.fractionalSecond || 0,
  };
}

/**
 * Converts a nominal Date/Time in a specific IANA timezone to a JavaScript Date object (UTC instant).
 *
 * Example:
 * Input: "2025-09-03T18:00:00", "Asia/Kolkata"
 * Correct Output: Date object representing 2025-09-03T12:30:00.000Z (UNIX 1756902600)
 *
 * @param {string} dateTimeString - ISO-like "YYYY-MM-DDTHH:mm:ss" or "YYYY-MM-DD HH:mm:ss"
 * @param {string} timeZone - IANA timezone identifier, e.g. "Asia/Kolkata" or "UTC"
 * @returns {Date | null}
 */
export function parseDateTimeInTimezone(dateTimeString, timeZone) {
  if (!dateTimeString || typeof dateTimeString !== 'string') return null;

  const match = dateTimeString.trim().match(
    /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?)?$/
  );

  if (!match) return null;

  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);
  const hour = match[4] !== undefined ? parseInt(match[4], 10) : 0;
  const minute = match[5] !== undefined ? parseInt(match[5], 10) : 0;
  const second = match[6] !== undefined ? parseInt(match[6], 10) : 0;
  const millisecond = match[7] !== undefined ? parseInt(match[7].padEnd(3, '0').slice(0, 3), 10) : 0;

  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
    return null;
  }

  // Construct nominal instant assuming UTC
  const nominalUtcMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond);

  if (timeZone === 'UTC') {
    return new Date(nominalUtcMs);
  }

  try {
    // 1st approximation: calculate offset at nominal instant
    const p1 = getTargetTimezoneParts(new Date(nominalUtcMs), timeZone);
    const measuredP1Ms = Date.UTC(p1.year, p1.month - 1, p1.day, p1.hour, p1.minute, p1.second, p1.millisecond);
    const offset1 = measuredP1Ms - nominalUtcMs;

    let candidateUtcMs = nominalUtcMs - offset1;

    // 2nd iteration for exact precision near DST boundaries
    const p2 = getTargetTimezoneParts(new Date(candidateUtcMs), timeZone);
    const measuredP2Ms = Date.UTC(p2.year, p2.month - 1, p2.day, p2.hour, p2.minute, p2.second, p2.millisecond);
    const offset2 = measuredP2Ms - candidateUtcMs;

    candidateUtcMs = nominalUtcMs - offset2;

    const finalDate = new Date(candidateUtcMs);
    return isNaN(finalDate.getTime()) ? null : finalDate;
  } catch {
    // Fallback if timezone not recognized
    return new Date(nominalUtcMs);
  }
}

/**
 * Formats a Date into a string suitable for <input type="datetime-local"> in the selected timezone.
 * Format: "YYYY-MM-DDTHH:mm:ss"
 *
 * @param {Date} date
 * @param {string} timeZone
 * @returns {string}
 */
export function formatForDatetimeInput(date, timeZone) {
  if (!date || isNaN(date.getTime())) return '';

  try {
    const parts = getTargetTimezoneParts(date, timeZone);
    const pad = (n, len = 2) => String(n).padStart(len, '0');

    return `${pad(parts.year, 4)}-${pad(parts.month)}-${pad(parts.day)}T${pad(parts.hour)}:${pad(parts.minute)}:${pad(parts.second)}`;
  } catch {
    return '';
  }
}
