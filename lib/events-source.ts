import rawEvents from "@/data/events.json"
import { categorize } from "@/lib/categorize"
import { classifyDepartment, splitDepartments } from "@/data/departments"
import { longWeekday, toDate } from "@/lib/date"
import type { RawEvent, ScheduleEvent } from "@/lib/types"

/**
 * 단일 데이터 진입점. 후속 단계에서 Google Sheets API 등 다른 소스로
 * 교체할 때 이 함수만 바꾸면 됩니다.
 */
export function loadEvents(): ScheduleEvent[] {
  const list = rawEvents as RawEvent[]

  return list
    .map((raw, idx): ScheduleEvent => {
      const isAllDay = raw.time.trim() === "종일"
      const startTime = isAllDay ? null : raw.time.trim() || null
      const date = raw.date
      const departments = splitDepartments(raw.department)
      const departmentKey = classifyDepartment(raw.department)

      return {
        id: `${date}-${idx}`,
        date,
        weekday: longWeekday(toDate(date)),
        isAllDay,
        startTime,
        title: raw.title,
        rawDepartment: raw.department,
        departments,
        departmentKey,
        note: raw.note,
        category: categorize(raw.title),
      }
    })
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date)
      const at = a.isAllDay ? "00:00" : a.startTime ?? "99:99"
      const bt = b.isAllDay ? "00:00" : b.startTime ?? "99:99"
      return at.localeCompare(bt)
    })
}

export function groupEventsByDate(events: ScheduleEvent[]) {
  const map = new Map<string, ScheduleEvent[]>()
  for (const e of events) {
    const arr = map.get(e.date) ?? []
    arr.push(e)
    map.set(e.date, arr)
  }
  return map
}
