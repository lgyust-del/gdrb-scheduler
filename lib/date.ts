import {
  addDays,
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns"
import { ko } from "date-fns/locale"

const KOREAN_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const

export function toDate(iso: string): Date {
  return parseISO(iso)
}

export function fmtDate(iso: string, pattern = "yyyy년 M월 d일") {
  return format(parseISO(iso), pattern, { locale: ko })
}

export function fmtMonthTitle(date: Date) {
  return format(date, "yyyy년 M월", { locale: ko })
}

export function fmtTime(time: string | null, isAllDay: boolean) {
  if (isAllDay) return "종일"
  return time ?? ""
}

export function shortWeekday(date: Date) {
  return KOREAN_WEEKDAYS[date.getDay()]
}

export function longWeekday(date: Date) {
  return `${shortWeekday(date)}요일`
}

/**
 * 월 그리드를 만드는 데 필요한 6주(42칸) 기준의 날짜 배열을 반환.
 * 월요일 시작.
 */
export function buildMonthMatrix(month: Date) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 })

  const days: Date[] = []
  let cursor = start
  while (cursor <= end) {
    days.push(cursor)
    cursor = addDays(cursor, 1)
  }

  while (days.length < 42) {
    days.push(addDays(days[days.length - 1], 1))
  }

  return days
}

export function isInMonth(day: Date, month: Date) {
  return isSameMonth(day, month)
}

export function isToday(day: Date, today: Date) {
  return isSameDay(day, today)
}

export function isWeekend(day: Date) {
  const dow = day.getDay()
  return dow === 0 || dow === 6
}

export function daysUntil(targetIso: string, base: Date) {
  const diff = differenceInCalendarDays(parseISO(targetIso), base)
  return diff
}
