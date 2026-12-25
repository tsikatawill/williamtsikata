const CHARACTERS_PER_WORD = 5;
const WORDS_PER_MINUTE = 200;

/** Estimated from the length of the post, so it never needs entering by hand. */
export function getReadTime(characters: number | null) {
  const words = (characters ?? 0) / CHARACTERS_PER_WORD;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatDate(date: string, month: "short" | "long") {
  return new Date(date).toLocaleDateString("en-US", {
    month,
    day: "numeric",
    year: "numeric",
    // Sanity dates have no time, so they parse as midnight UTC.
    timeZone: "UTC",
  });
}
