/** Team totals, counted from src/data/history.yaml so they never go out of date. */
import { getCollection } from 'astro:content';

const entries = await getCollection('history');
const results = entries.flatMap((e) => e.data.results);

export const stats = {
  seasons: entries.filter((e) => !e.data.offseason).length,
  awards: entries.reduce((n, e) => n + e.data.awards.length, 0),
  eventWins: results.filter((r) => r.result.startsWith('Winner')).length,
  offseasonWins: entries.filter((e) => e.data.offseason).flatMap((e) => e.data.results).filter((r) => r.result.startsWith('Winner')).length,
  championships: results.filter((r) => r.event.startsWith('FIRST Championship')).length,
};
