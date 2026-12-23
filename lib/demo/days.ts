const DAY = 86_400_000;
const now = Date.now();

/** The date a number of days ago. Negative numbers are in the future. */
export const daysAgo = (days: number) => new Date(now - days * DAY).toISOString();
