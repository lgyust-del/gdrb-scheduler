export type EventCategory =
  | "meeting"
  | "training"
  | "report"
  | "inspection"
  | "event"
  | "holiday"
  | "personal"
  | "other"

export type RawEvent = {
  date: string
  time: string
  title: string
  department: string
  note: string
}

export type ScheduleEvent = {
  id: string
  date: string
  weekday: string
  isAllDay: boolean
  startTime: string | null
  title: string
  rawDepartment: string
  departments: string[]
  departmentKey: DepartmentKey
  note: string
  category: EventCategory
}

export type DepartmentKey =
  | "strategy"
  | "sales"
  | "marketing"
  | "tech"
  | "design"
  | "hr"
  | "finance"
  | "operations"
  | "legal"
  | "global"
  | "rnd"
  | "all"
  | "personal"
  | "holiday"

export type DepartmentMeta = {
  key: DepartmentKey
  label: string
  swatch: string
  pillBg: string
  pillText: string
  pillRing: string
  dot: string
}

export type CategoryMeta = {
  key: EventCategory
  label: string
  icon: string
}
