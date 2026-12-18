import { DEFAULT_WEBINAR_CONFIG, INITIAL_BONUSES, INITIAL_TRAINERS } from '@/data/webinarData';

const DJANGO_INTERNAL_URL = (process.env.DJANGO_INTERNAL_URL || 'http://127.0.0.1:8001').replace(/\/$/, '');

export async function getInitialBootstrapData() {
  try {
    const res = await fetch(`${DJANGO_INTERNAL_URL}/api/public/bootstrap`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (res.ok) {
      const json = await res.json();
      return {
        webinarConfig: json.webinarConfig || DEFAULT_WEBINAR_CONFIG,
        trainers: Array.isArray(json.trainers) && json.trainers.length ? json.trainers : INITIAL_TRAINERS,
        bonuses: Array.isArray(json.bonuses) && json.bonuses.length ? json.bonuses : INITIAL_BONUSES,
        serverTimeIso: json.serverTimeIso || new Date().toISOString(),
      };
    }
  } catch {
    // Fallback when running next build before Django runtime starts
  }

  return {
    webinarConfig: DEFAULT_WEBINAR_CONFIG,
    trainers: INITIAL_TRAINERS,
    bonuses: INITIAL_BONUSES,
    serverTimeIso: new Date().toISOString(),
  };
}
