// Ελληνικό timezone
const GREEK_TIMEZONE = 'Europe/Athens';

/**
 * Μετατρέπει Date σε string format YYYY-MM-DD (local Greece time)
 */
export const formatDateToLocal = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Parse date string (YYYY-MM-DD) σε Date object (local time)
 */
export const parseDateFromString = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Παίρνει την τρέχουσα ημερομηνία σε ελληνική ώρα
 */
export const getTodayGreece = () => {
  return new Date(new Date().toLocaleString('en-US', { timeZone: GREEK_TIMEZONE }));
};

/**
 * Format DateTime για Supabase (ISO string αλλά με local date)
 */
export const formatDateTimeForDB = (dateStr, timeStr = '00:00:00') => {
  const date = parseDateFromString(dateStr);
  const [hours, minutes, seconds] = timeStr.split(':').map(Number);
  date.setHours(hours, minutes, seconds || 0, 0);
  
  // Επιστρέφουμε ISO format αλλά χωρίς timezone conversion
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const sec = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hour}:${min}:${sec}`;
};