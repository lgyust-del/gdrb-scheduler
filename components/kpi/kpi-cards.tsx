"use client"

import {
  BookOpen,
  CalendarRange,
  PartyPopper,
  Users,
} from "lucide-react"

import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  events: ScheduleEvent[]
}

export function KpiCards({ events }: Props) {
  const total = events.length
  const meetings = events.filter((e) => e.category === "meeting").length
  const trainingsAndEvents = events.filter(
    (e) => e.category === "training" || e.category === "event"
  ).length
  const offDays = events.filter((e) => e.category === "holiday").length

  const items = [
    {
      label: "전체 일정",
      value: total,
      unit: "건",
      icon: CalendarRange,
      tone: "text-foreground",
    },
    {
      label: "회의",
      value: meetings,
      unit: "건",
      icon: Users,
      tone: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "교육 / 행사",
      value: trainingsAndEvents,
      unit: "건",
      icon: BookOpen,
      tone: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "휴무",
      value: offDays,
      unit: "일",
      icon: PartyPopper,
      tone: "text-red-600 dark:text-red-400",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map(({ label, value, unit, icon: Icon, tone }) => (
        <div
          key={label}
          className="bg-card flex flex-col gap-2 rounded-lg border p-3.5"
        >
          <div className="text-muted-foreground flex items-center justify-between text-[11px] font-medium">
            <span>{label}</span>
            <Icon className={cn("size-3.5", tone)} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-semibold tabular-nums">{value}</span>
            <span className="text-muted-foreground text-xs">{unit}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
