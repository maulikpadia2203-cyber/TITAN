import { DemoEventLog, DemoEventType, QuizAnswers, StoreBooking } from "@/types";

const KEYS = {
  WISHLIST: "titan_upgrade_wishlist_v1",
  COMPARE: "titan_upgrade_compare_v1",
  QUIZ: "titan_upgrade_quiz_v1",
  BOOKINGS: "titan_upgrade_bookings_v1",
  EVENTS: "titan_upgrade_events_v1",
  UTM: "titan_upgrade_utm_v1",
} as const;

const isBrowser = () => typeof window !== "undefined";

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues cleanly in demonstration mode
  }
}

export function getSavedWishlist(): string[] {
  return readJson<string[]>(KEYS.WISHLIST, []);
}

export function saveWishlist(ids: string[]): void {
  writeJson(KEYS.WISHLIST, ids);
}

export function getSavedCompare(): string[] {
  return readJson<string[]>(KEYS.COMPARE, []);
}

export function saveCompare(ids: string[]): void {
  writeJson(KEYS.COMPARE, ids.slice(0, 3));
}

export function getSavedQuiz(): QuizAnswers | null {
  return readJson<QuizAnswers | null>(KEYS.QUIZ, null);
}

export function saveQuiz(answers: QuizAnswers | null): void {
  writeJson(KEYS.QUIZ, answers);
}

export function getSavedBookings(): StoreBooking[] {
  return readJson<StoreBooking[]>(KEYS.BOOKINGS, []);
}

export function saveBookings(bookings: StoreBooking[]): void {
  writeJson(KEYS.BOOKINGS, bookings);
}

export interface UtmAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  capturedAt?: string;
}

export function getSavedUtm(): UtmAttribution {
  return readJson<UtmAttribution>(KEYS.UTM, {});
}

export function captureUtmFromUrl(): UtmAttribution {
  if (!isBrowser()) return {};
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source") || undefined;
  const utmMedium = params.get("utm_medium") || undefined;
  const utmCampaign = params.get("utm_campaign") || undefined;

  if (utmSource || utmMedium || utmCampaign) {
    const utm: UtmAttribution = {
      utmSource,
      utmMedium,
      utmCampaign,
      capturedAt: new Date().toISOString(),
    };
    writeJson(KEYS.UTM, utm);
    return utm;
  }
  return readJson<UtmAttribution>(KEYS.UTM, {});
}

export function getDemoEvents(): DemoEventLog[] {
  return readJson<DemoEventLog[]>(KEYS.EVENTS, []);
}

export function appendDemoEvent(
  type: DemoEventType,
  label: string,
  detail?: string
): DemoEventLog[] {
  const existing = getDemoEvents();
  const utm = readJson<UtmAttribution>(KEYS.UTM, {});
  const next: DemoEventLog = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    label,
    detail,
    utmSource: utm.utmSource,
    utmCampaign: utm.utmCampaign,
    timestamp: new Date().toISOString(),
  };
  const updated = [next, ...existing].slice(0, 60);
  writeJson(KEYS.EVENTS, updated);
  return updated;
}

export function clearDemoEvents(): void {
  writeJson<DemoEventLog[]>(KEYS.EVENTS, []);
}
