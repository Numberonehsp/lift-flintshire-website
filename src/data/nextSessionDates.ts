// Single source of truth for one-off "next session" dates that don't follow a
// fixed weekly pattern the Programme_Sessions Google Sheet tab can express.
// Update the date here — it flows through to both the Programmes & Events
// card and the relevant registration page.
//
// api/submit-form.ts keeps its own duplicate of these two dates (Vercel
// functions can't reliably import across the api/ boundary) — update both
// places when either date changes.

export const WOMENS_RUN_CLUB_NEXT_SESSION = new Date(2026, 7, 15) // 15 August 2026
export const COUCH_TO_5K_NEXT_COHORT_START = new Date(2026, 8, 9) // 9 September 2026

export function formatSessionDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function sessionHasPassed(date: Date): boolean {
  const now = new Date()
  return now > new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59)
}

/** The formatted date, or the given wording once it has passed, so old dates are never advertised. */
export function upcomingDateLabel(date: Date, prefix: string, whenPassed: string): string {
  return sessionHasPassed(date) ? whenPassed : `${prefix}${formatSessionDate(date)}`
}
