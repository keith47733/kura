import { MediaStatus, SeasonWireframeGroup } from "@/types";

/**
 * Shared utility functions for KURA
 * Extracted for DRY compliance, consistent date handling, and dead-code reduction.
 */

/**
 * Extracts a 4-digit release or broadcast year from a TMDB date string (YYYY-MM-DD).
 * Returns fallback "—" when missing or unparseable.
 */
export function formatYear(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const cleaned = dateStr.trim();
  if (cleaned.length < 4) return "—";
  const year = cleaned.slice(0, 4);
  return isNaN(Number(year)) ? "—" : year;
}

/**
 * Parses numeric 4-digit year from date string. Returns null if invalid.
 */
export function parseYear(dateStr?: string | null): number | null {
  if (!dateStr) return null;
  const num = parseInt(dateStr.slice(0, 4), 10);
  return isNaN(num) ? null : num;
}

/**
 * Categorizes a release date into discovery era decades.
 */
export function getDecadeFromDate(dateStr?: string | null): string {
  if (!dateStr) return "2020s";
  const year = parseInt(dateStr.slice(0, 4), 10);
  if (isNaN(year)) return "2020s";
  if (year >= 2020) return "2020s";
  if (year >= 2010) return "2010s";
  if (year >= 2000) return "2000s";
  if (year >= 1990) return "1990s";
  return "classic";
}

/**
 * Resolves the primary active date for a media item (next broadcast date, or release date).
 */
export function getItemDate(item: {
  next_air_date?: string | null;
  release_date?: string | null;
}): string | null {
  return item.next_air_date || item.release_date || null;
}

/**
 * Formats a calendar banner date (YYYY-MM-DD) into full string and relative distance label.
 */
export function formatDateBanner(dateStr: string): {
  full: string;
  relative: string;
} {
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    const dateObj = new Date(year, month - 1, day, 12, 0, 0);

    const full = dateObj
      .toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      .toUpperCase();

    // Calculate relative distance
    const today = new Date();
    const todayNoon = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      12,
      0,
      0,
    );
    const diffDays = Math.round(
      (dateObj.getTime() - todayNoon.getTime()) / (1000 * 60 * 60 * 24),
    );

    let relative = "";
    if (diffDays === 0) {
      relative = "TODAY";
    } else if (diffDays === 1) {
      relative = "TOMORROW";
    } else if (diffDays === -1) {
      relative = "YESTERDAY";
    } else if (diffDays > 1 && diffDays <= 6) {
      const weekday = dateObj
        .toLocaleDateString("en-US", { weekday: "long" })
        .toUpperCase();
      relative = `THIS ${weekday}`;
    } else if (diffDays > 6 && diffDays <= 13) {
      const weekday = dateObj
        .toLocaleDateString("en-US", { weekday: "long" })
        .toUpperCase();
      relative = `NEXT ${weekday}`;
    } else if (diffDays > 13) {
      relative = `IN ${diffDays} DAYS`;
    } else {
      relative = `${Math.abs(diffDays)} DAYS AGO`;
    }

    return { full, relative };
  } catch {
    return { full: dateStr.toUpperCase(), relative: "" };
  }
}

/**
 * Formats TMDB rating with 1 decimal precision, or returns a fallback.
 */
export function formatTmdbRating(rating?: number | null): string {
  if (rating === undefined || rating === null || isNaN(rating)) {
    return "UNRATED";
  }
  return rating.toFixed(1);
}

/**
 * Simple conditional class name merger.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Calculates the next media watch status based on TV season and episode watch progress.
 */
export function calculateNextStatusFromEpisodes(
  updatedSeasons: SeasonWireframeGroup[],
  currentStatus: MediaStatus | null,
  seriesStatus?: string | null,
): MediaStatus | null {
  const totalCount = updatedSeasons.reduce(
    (acc, s) => acc + s.episodes.length,
    0,
  );
  if (totalCount === 0) return currentStatus;

  const watchedCount = updatedSeasons.reduce(
    (acc, s) => acc + s.episodes.filter((e) => e.watched_boolean).length,
    0,
  );

  // 1. All episodes watched
  if (watchedCount === totalCount) {
    const sLower = (seriesStatus || "").toLowerCase();
    const isEnded =
      sLower === "ended" || sLower === "canceled" || sLower === "cancelled";
    if (isEnded) {
      return "watched";
    }
    // Ongoing or returning series: caught up, so it is actively watching
    return "watching";
  }

  // 2. Partial episodes watched (between 1 and totalCount - 1)
  if (watchedCount > 0 && watchedCount < totalCount) {
    return "watching";
  }

  // 3. 0 episodes watched
  if (watchedCount === 0) {
    if (currentStatus === "watched") {
      return "watching";
    }
    return currentStatus;
  }

  return currentStatus;
}

/**
 * Canonical TMDB Genre ID to clean display label mapping.
 */
export const TMDB_GENRE_NAMES: Record<number, string> = {
  // Movies & Shared
  28: "ACTION",
  12: "ADVENTURE",
  16: "ANIMATION",
  35: "COMEDY",
  80: "CRIME",
  99: "DOCS",
  18: "DRAMA",
  10751: "FAMILY",
  14: "FANTASY",
  36: "HISTORY",
  27: "HORROR",
  10402: "MUSIC",
  9648: "MYSTERY",
  10749: "ROMANCE",
  878: "SCI-FI",
  10770: "TV MOVIE",
  53: "THRILLER",
  10752: "WAR",
  37: "WESTERN",
  // TV specific
  10759: "ACTION",
  10762: "KIDS",
  10763: "NEWS",
  10764: "REALITY",
  10765: "SCI-FI",
  10766: "SOAP",
  10767: "TALK",
  10768: "WAR",
};

/**
 * Maps TMDB Genre IDs to discover filter keys when applicable.
 */
export const TMDB_GENRE_TO_KEY: Record<number, string> = {
  28: "action",
  10759: "action",
  878: "scifi",
  10765: "scifi",
  27: "horror",
  35: "comedy",
  18: "drama",
  99: "documentary",
};

/**
 * Resolves a clean primary genre label (e.g. "SCI-FI", "ACTION") for compact card displays.
 */
export function getPrimaryGenre(item?: {
  genre_ids?: number[];
  genres?: Array<{ id: number; name: string }>;
}): string | null {
  if (!item) return null;

  if (item.genres && item.genres.length > 0) {
    for (const g of item.genres) {
      if (TMDB_GENRE_NAMES[g.id]) {
        return TMDB_GENRE_NAMES[g.id];
      }
      const name = g.name.trim().toUpperCase();
      if (name === "SCIENCE FICTION") return "SCI-FI";
      if (name === "ACTION & ADVENTURE") return "ACTION";
      if (name === "SCI-FI & FANTASY") return "SCI-FI";
      if (name === "DOCUMENTARY") return "DOCS";
      if (name) return name;
    }
  }

  if (item.genre_ids && item.genre_ids.length > 0) {
    for (const id of item.genre_ids) {
      if (TMDB_GENRE_NAMES[id]) {
        return TMDB_GENRE_NAMES[id];
      }
    }
  }

  return null;
}

/**
 * Resolves all genres for an item with optional discovery link key for interactive pills.
 */
export function getGenreList(item?: {
  genre_ids?: number[];
  genres?: Array<{ id: number; name: string }>;
}): Array<{ id: number; name: string; key?: string }> {
  if (!item) return [];

  const seen = new Set<string>();
  const list: Array<{ id: number; name: string; key?: string }> = [];

  if (item.genres && item.genres.length > 0) {
    for (const g of item.genres) {
      let name = TMDB_GENRE_NAMES[g.id] || g.name.toUpperCase();
      if (name === "SCIENCE FICTION") name = "SCI-FI";
      if (name === "ACTION & ADVENTURE") name = "ACTION";
      if (name === "SCI-FI & FANTASY") name = "SCI-FI";
      if (name === "DOCUMENTARY") name = "DOCS";

      if (!seen.has(name)) {
        seen.add(name);
        list.push({
          id: g.id,
          name,
          key: TMDB_GENRE_TO_KEY[g.id],
        });
      }
    }
    return list;
  }

  if (item.genre_ids && item.genre_ids.length > 0) {
    for (const id of item.genre_ids) {
      const name = TMDB_GENRE_NAMES[id];
      if (name && !seen.has(name)) {
        seen.add(name);
        list.push({
          id,
          name,
          key: TMDB_GENRE_TO_KEY[id],
        });
      }
    }
  }

  return list;
}
