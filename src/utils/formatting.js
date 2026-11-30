/**
 * Formatting utilities for CHRONO
 * Clean English locale formatting, ISO 8601, RFC 2822 / UTC, and timezone-localized strings.
 */

import { getTimezoneOffset, getTimezoneFullName } from './timezone.js';

/**
 * Generates all standard output formats for a given Date in a specified timezone.
 *
 * @param {Date} date
 * @param {string} timeZone - IANA timezone identifier
 * @returns {{
 *   iso: string,
 *   utc: string,
 *   selectedTzLong: string,
 *   selectedTzShort: string,
 *   localLong: string,
 *   localShort: string,
 *   tzOffset: string,
 *   tzFullName: string,
 *   timeOnly: string,
 *   dateOnly: string
 * } | null}
 */
export function formatAllDateOutputs(date, timeZone = 'UTC') {
  if (!date || isNaN(date.getTime())) return null;

  const iso = date.toISOString();
  const utc = date.toUTCString();

  // Selected timezone full string
  let selectedTzLong = '';
  let selectedTzShort = '';
  let timeOnly = '';
  let dateOnly = '';

  try {
    selectedTzLong = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    }).format(date);

    // 24-hour short format: YYYY-MM-DD HH:mm:ss
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const map = {};
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = p.value;
    }
    selectedTzShort = `${map.year}-${map.month}-${map.day} ${map.hour}:${map.minute}:${map.second}`;
    timeOnly = `${map.hour}:${map.minute}:${map.second}`;
    dateOnly = `${map.year}-${map.month}-${map.day}`;
  } catch {
    selectedTzLong = date.toLocaleString('en-US');
    selectedTzShort = iso;
    timeOnly = iso.slice(11, 19);
    dateOnly = iso.slice(0, 10);
  }

  // Local system browser time
  let localLong = '';
  let localShort = '';
  try {
    localLong = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);

    const localParts = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const lmap = {};
    for (const p of localParts) {
      if (p.type !== 'literal') lmap[p.type] = p.value;
    }
    localShort = `${lmap.year}-${lmap.month}-${lmap.day} ${lmap.hour}:${lmap.minute}:${lmap.second}`;
  } catch {
    localLong = date.toLocaleString();
    localShort = date.toISOString();
  }

  const tzOffset = getTimezoneOffset(timeZone, date);
  const tzFullName = getTimezoneFullName(timeZone, date);

  return {
    iso,
    utc,
    selectedTzLong,
    selectedTzShort,
    localLong,
    localShort,
    tzOffset,
    tzFullName,
    timeOnly,
    dateOnly,
  };
}
