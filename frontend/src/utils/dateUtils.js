// Pure JS Date Helper Utilities

/**
 * Format Date object or ISO string to YYYY-MM-DD
 */
export const formatDateKey = (date) => {
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format YYYY-MM-DD string to readable string e.g., "Aug 8, 2026"
 */
export const formatReadableDate = (dateStr, includeYear = true) => {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {})
  });
};

/**
 * Calculate absolute difference in full calendar days between two YYYY-MM-DD strings or Date objects
 */
export const getDaysDifference = (startDate, endDate) => {
  const d1 = new Date(startDate);
  const d2 = new Date(endDate);
  // Reset hours to midnight UTC
  const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
  return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
};

/**
 * Add N days to a YYYY-MM-DD string and return new YYYY-MM-DD string
 */
export const addDaysToDate = (dateStr, days) => {
  const parts = dateStr.split('-');
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  d.setDate(d.getDate() + days);
  return formatDateKey(d);
};

/**
 * Get days in month for a given year & month index (0-11)
 */
export const getDaysInMonth = (year, monthIndex) => {
  return new Date(year, monthIndex + 1, 0).getDate();
};

/**
 * Get first day of week for a given year & month index (0 = Sun, 1 = Mon, etc.)
 */
export const getFirstDayOfMonth = (year, monthIndex) => {
  return new Date(year, monthIndex, 1).getDay();
};

/**
 * Get today's YYYY-MM-DD string
 */
export const getTodayKey = () => {
  return formatDateKey(new Date());
};
