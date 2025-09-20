// Time utility functions for TimeTrace PoC

/**
 * Convert datetime-local input to UTC ISO string
 */
export function toUTCISOString(datetimeLocal: string): string {
  return new Date(datetimeLocal).toISOString();
}

/**
 * Format date for ICS calendar format (YYYYMMDDTHHMMSSZ)
 */
export function toICSDateFormat(isoString: string): string {
  const date = new Date(isoString);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
}

/**
 * Generate ICS calendar content from events
 */
export function generateICSCalendar(events: any[]): string {
  const now = new Date();
  const timestamp = toICSDateFormat(now.toISOString());
  
  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TimeTrace PoC//NONSGML Event Tracker//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ].join('\r\n');

  for (const event of events) {
    const uid = `${event.id}@timetrace-poc.local`;
    const dtstart = toICSDateFormat(event.start_at);
    const dtend = toICSDateFormat(event.end_at);
    
    // Build description from source, note, and tags
    const descriptionParts = [];
    if (event.source) descriptionParts.push(`Source: ${event.source}`);
    if (event.note) descriptionParts.push(`Note: ${event.note}`);
    if (event.tags) descriptionParts.push(`Tags: ${event.tags}`);
    const description = descriptionParts.join('\\n');

    icsContent += '\r\n' + [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${timestamp}`,
      `DTSTART:${dtstart}`,
      `DTEND:${dtend}`,
      `SUMMARY:${event.title.replace(/[,;\\]/g, '\\$&')}`, // Escape special characters
      `DESCRIPTION:${description.replace(/[,;\\]/g, '\\$&')}`,
      'END:VEVENT'
    ].join('\r\n');
  }

  icsContent += '\r\n' + 'END:VCALENDAR';
  return icsContent;
}

/**
 * Sanitize input text to prevent XSS and other issues
 */
export function sanitizeText(text: string): string {
  return text.trim().replace(/[<>\"'&]/g, (match) => {
    const escapeMap: { [key: string]: string } = {
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '&': '&amp;'
    };
    return escapeMap[match] || match;
  });
}