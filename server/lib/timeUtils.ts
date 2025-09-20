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
 * Escape text for ICS format
 */
export function escapeICSText(text: string): string {
  if (!text) return '';
  
  return text
    // First escape existing backslashes, commas, and semicolons
    .replace(/[\\,;]/g, '\\$&')
    // Then replace actual newlines with literal \n (not escaped backslashes)
    .replace(/[\r\n]/g, '\\n');
}

/**
 * Fold long lines to 75 octets per RFC 5545
 */
export function foldICSLine(line: string): string {
  if (line.length <= 75) return line;
  
  const folded = [];
  let pos = 0;
  
  // First line can be 75 chars
  folded.push(line.substring(pos, 75));
  pos = 75;
  
  // Subsequent lines start with space and can be 74 chars
  while (pos < line.length) {
    folded.push(' ' + line.substring(pos, pos + 74));
    pos += 74;
  }
  
  return folded.join('\r\n');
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

    // Escape and fold lines properly
    const summaryLine = foldICSLine(`SUMMARY:${escapeICSText(event.title)}`);
    const descriptionLine = foldICSLine(`DESCRIPTION:${escapeICSText(description)}`);

    icsContent += '\r\n' + [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${timestamp}`,
      `DTSTART:${dtstart}`,
      `DTEND:${dtend}`,
      summaryLine,
      descriptionLine,
      'END:VEVENT'
    ].join('\r\n');
  }

  icsContent += '\r\n' + 'END:VCALENDAR';
  return icsContent;
}

/**
 * Basic text sanitization - just trim whitespace
 */
export function sanitizeText(text: string): string {
  return text.trim();
}