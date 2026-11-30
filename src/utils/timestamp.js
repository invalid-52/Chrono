/**
 * Timestamp utilities for CHRONO
 * Robust parsing, unit auto-detection, precision preservation, and calendar metadata.
 */

/**
 * Detects whether a raw numeric string represents seconds or milliseconds.
 *
 * Heuristics:
 * - 10-11 digits (e.g. 1756895400) -> seconds (1970 to 2286)
 * - 12-14 digits (e.g. 1756895400000) -> milliseconds
 * - 15-16 digits -> microseconds (auto-scaled to ms)
 * - 17+ digits -> nanoseconds (auto-scaled to ms)
 * - Small integers (e.g. 0, -1, 1000) -> seconds by default unless specified
 */
export function detectTimestampUnit(raw) {
  if (!raw || typeof raw !== 'string') {
    return { unit: 'seconds', label: 'Seconds (s)', digits: 0 };
  }

  const clean = raw.trim().replace(/^[-+]/, '').split('.')[0];
  const digits = clean.length;

  if (digits >= 17) {
    return { unit: 'nanoseconds', label: 'Nanoseconds (ns)', digits };
  }
  if (digits >= 15) {
    return { unit: 'microseconds', label: 'Microseconds (μs)', digits };
  }
  if (digits >= 12) {
    return { unit: 'milliseconds', label: 'Milliseconds (ms)', digits };
  }
  return { unit: 'seconds', label: 'Seconds (s)', digits };
}

/**
 * Parses a raw UNIX input string with auto-detection or forced unit.
 *
 * @param {string} raw - The raw input string.
 * @param {'auto' | 'seconds' | 'milliseconds' | 'microseconds' | 'nanoseconds'} unitPreference
 * @returns {{
 *   valid: boolean,
 *   date: Date | null,
 *   unixSeconds: number | null,
 *   unixMs: number | null,
 *   detectedUnit: string,
 *   error: string | null
 * }}
 */
export function parseUnixTimestamp(raw, unitPreference = 'auto') {
  if (raw === null || raw === undefined) {
    return { valid: false, date: null, unixSeconds: null, unixMs: null, detectedUnit: 'seconds', error: null };
  }

  const str = String(raw).trim();
  if (!str) {
    return { valid: false, date: null, unixSeconds: null, unixMs: null, detectedUnit: 'seconds', error: null };
  }

  // Support numeric formats including scientific notation if valid
  const num = Number(str);
  if (isNaN(num) || !isFinite(num)) {
    return {
      valid: false,
      date: null,
      unixSeconds: null,
      unixMs: null,
      detectedUnit: 'unknown',
      error: 'Invalid UNIX timestamp. Please enter numeric digits.',
    };
  }

  // Determine effective unit
  let effectiveUnit = unitPreference;
  if (unitPreference === 'auto') {
    const detection = detectTimestampUnit(str);
    effectiveUnit = detection.unit;
  }

  let msValue;
  if (effectiveUnit === 'nanoseconds') {
    msValue = Math.floor(num / 1000000);
  } else if (effectiveUnit === 'microseconds') {
    msValue = Math.floor(num / 1000);
  } else if (effectiveUnit === 'milliseconds') {
    msValue = Math.round(num);
  } else {
    // seconds (supports fractional seconds e.g. 1756895400.5)
    msValue = Math.round(num * 1000);
  }

  // Validate within JavaScript Date supported range (-100,000,000 days to +100,000,000 days from epoch)
  // Approx +/- 8.64e15 ms
  if (Math.abs(msValue) > 8.64e15) {
    return {
      valid: false,
      date: null,
      unixSeconds: null,
      unixMs: null,
      detectedUnit: effectiveUnit,
      error: 'Timestamp out of range (exceeds ±100,000,000 days from Unix epoch).',
    };
  }

  const date = new Date(msValue);
  if (isNaN(date.getTime())) {
    return {
      valid: false,
      date: null,
      unixSeconds: null,
      unixMs: null,
      detectedUnit: effectiveUnit,
      error: 'Invalid timestamp value.',
    };
  }

  const unixSeconds = Math.floor(msValue / 1000);
  const unixMs = msValue;

  return {
    valid: true,
    date,
    unixSeconds,
    unixMs,
    detectedUnit: effectiveUnit,
    error: null,
  };
}

/**
 * Calculates human-readable relative time from a given date to now.
 *
 * @param {Date} date
 * @param {Date} [now]
 * @returns {string} e.g. "just now", "3 minutes ago", "in 2 hours", "5 months ago"
 */
export function getRelativeTime(date, now = new Date()) {
  if (!date || isNaN(date.getTime())) return '';

  const diffMs = date.getTime() - now.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const absSec = Math.abs(diffSec);
  const isFuture = diffSec > 0;

  if (absSec < 5) return 'just now';
  if (absSec < 60) return isFuture ? `in ${absSec} seconds` : `${absSec} seconds ago`;

  const absMin = Math.round(absSec / 60);
  if (absMin < 60) {
    return isFuture
      ? `in ${absMin} minute${absMin !== 1 ? 's' : ''}`
      : `${absMin} minute${absMin !== 1 ? 's' : ''} ago`;
  }

  const absHours = Math.round(absMin / 60);
  if (absHours < 24) {
    return isFuture
      ? `in ${absHours} hour${absHours !== 1 ? 's' : ''}`
      : `${absHours} hour${absHours !== 1 ? 's' : ''} ago`;
  }

  const absDays = Math.round(absHours / 24);
  if (absDays < 30) {
    return isFuture
      ? `in ${absDays} day${absDays !== 1 ? 's' : ''}`
      : `${absDays} day${absDays !== 1 ? 's' : ''} ago`;
  }

  const absMonths = Math.round(absDays / 30.44);
  if (absMonths < 12) {
    return isFuture
      ? `in ${absMonths} month${absMonths !== 1 ? 's' : ''}`
      : `${absMonths} month${absMonths !== 1 ? 's' : ''} ago`;
  }

  const absYears = Math.round(absDays / 365.25);
  return isFuture
    ? `in ${absYears} year${absYears !== 1 ? 's' : ''}`
    : `${absYears} year${absYears !== 1 ? 's' : ''} ago`;
}

/**
 * Computes calendar metadata for a date:
 * - Day of the week
 * - Day of the year
 * - ISO week number
 * - Leap year status
 */
export function getCalendarMeta(date, timeZone = 'UTC') {
  if (!date || isNaN(date.getTime())) return null;

  const targetDate = new Date(date.getTime());

  // Use UTC projection or local
  const year = targetDate.getUTCFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  // Day of year
  const startOfYear = Date.UTC(year, 0, 1);
  const diffDays = Math.floor((targetDate.getTime() - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
  const totalDaysInYear = isLeap ? 366 : 365;

  // ISO Week calculation
  const tempDate = new Date(targetDate.getTime());
  tempDate.setUTCDate(tempDate.getUTCDate() + 4 - (tempDate.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(tempDate.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((tempDate - yearStart) / 86400000 + 1) / 7);

  return {
    dayOfYear: `Day ${diffDays} of ${totalDaysInYear}`,
    weekNumber: `Week ${weekNo}`,
    leapYear: isLeap ? 'Leap year (366 days)' : 'Common year (365 days)',
  };
}
