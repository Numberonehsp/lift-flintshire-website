import { describe, it, expect, vi, afterEach } from 'vitest'
import { formatSessionDate, upcomingDateLabel } from './nextSessionDates'

describe('upcomingDateLabel', () => {
  afterEach(() => { vi.useRealTimers() })
  const date = new Date(2026, 8, 9)

  it('shows the date up to and including the day itself', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 8, 9, 20, 0))
    expect(upcomingDateLabel(date, 'Starts ', 'To be announced')).toBe(`Starts ${formatSessionDate(date)}`)
  })

  it('shows the fallback wording from the next day', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 8, 10, 0, 1))
    expect(upcomingDateLabel(date, 'Starts ', 'To be announced')).toBe('To be announced')
  })
})
