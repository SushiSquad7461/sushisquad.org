/** All events from src/data/site.ts as a calendar file, linked from the calendar page. */
import type { APIRoute } from 'astro';
import { site } from '../data/site';

const compact = (iso: string) => iso.replaceAll('-', '');
/** All-day events end on the day after the last one. */
const dayAfter = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
const escape = (text: string) => text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
/** Lines over 75 bytes have to be wrapped, with a space at the start of the next one. */
const fold = (line: string) => line.match(/.{1,70}/gu)!.join('\r\n ');

export const GET: APIRoute = () => {
  const events = site.events.flatMap((e) => [
    'BEGIN:VEVENT',
    `UID:${e.start}-${e.name.toLowerCase().replace(/\W+/g, '-')}@sushisquad.org`,
    `DTSTAMP:${compact(new Date().toISOString().slice(0, 10))}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(e.start)}`,
    `DTEND;VALUE=DATE:${compact(dayAfter(e.end))}`,
    `SUMMARY:${escape(`Sushi Squad: ${e.name}${e.competition ? ' district event' : ''}`)}`,
    ...(e.place ? [`LOCATION:${escape(e.place)}`] : []),
    `DESCRIPTION:${escape(e.text)}`,
    `URL:${e.url}`,
    'END:VEVENT',
  ]);
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sushi Squad 7461//sushisquad.org//EN', 'X-WR-CALNAME:Sushi Squad 7461', ...events, 'END:VCALENDAR'];
  return new Response(body.map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
