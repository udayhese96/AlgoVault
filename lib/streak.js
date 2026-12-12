/**
 * Format a Date or timestamp string into a local YYYY-MM-DD key.
 */
export function formatLocalDate(date) {
  if (!date) return null
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return null

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseYmdUtcMs(ymd) {
  const [y, m, d] = ymd.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

/**
 * Compute daily activity counts and current/longest streaks from question timestamps.
 * Counts both question creation (`created_at`) and solution saves on later days (`updated_at`).
 */
export function computeActivityAndStreaks(questions = []) {
  const activityMap = {}

  for (const q of questions) {
    const createdDate = formatLocalDate(q.created_at)
    const updatedDate = formatLocalDate(q.updated_at)

    if (createdDate) {
      activityMap[createdDate] = (activityMap[createdDate] || 0) + 1
    }
    if (updatedDate && updatedDate !== createdDate) {
      activityMap[updatedDate] = (activityMap[updatedDate] || 0) + 1
    }
  }

  const activeDates = Object.keys(activityMap).sort()
  let longestStreak = 0
  let currentStreak = 0

  if (activeDates.length > 0) {
    let tempStreak = 1
    longestStreak = 1

    for (let i = 1; i < activeDates.length; i++) {
      const prevMs = parseYmdUtcMs(activeDates[i - 1])
      const currMs = parseYmdUtcMs(activeDates[i])
      const diffDays = Math.round((currMs - prevMs) / (1000 * 60 * 60 * 24))

      if (diffDays === 1) {
        tempStreak++
        longestStreak = Math.max(longestStreak, tempStreak)
      } else if (diffDays > 1) {
        tempStreak = 1
      }
    }
  }

  const dateWalker = new Date()
  dateWalker.setHours(0, 0, 0, 0)

  const todayStr = formatLocalDate(dateWalker)
  const solvedToday = Boolean(activityMap[todayStr])

  if (solvedToday) {
    currentStreak++
    dateWalker.setDate(dateWalker.getDate() - 1)
  } else {
    dateWalker.setDate(dateWalker.getDate() - 1)
    const yesterdayStr = formatLocalDate(dateWalker)
    if (activityMap[yesterdayStr]) {
      currentStreak++
      dateWalker.setDate(dateWalker.getDate() - 1)
    }
  }

  while (currentStreak > 0) {
    const dateStr = formatLocalDate(dateWalker)
    if (activityMap[dateStr]) {
      currentStreak++
      dateWalker.setDate(dateWalker.getDate() - 1)
    } else {
      break
    }
  }

  return { activityMap, currentStreak, longestStreak, solvedToday }
}
