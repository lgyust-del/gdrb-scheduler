"use client"

import { DEPARTMENTS } from "@/data/departments"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  event: ScheduleEvent
  variant?: "compact" | "full"
  onClick?: () => void
}

export function EventPill({ event, variant = "compact", onClick }: Props) {
  const dept = DEPARTMENTS[event.departmentKey]
  const isHoliday = event.category === "holiday"

  if (variant === "compact") {
    return (
      <button
        onClick={onClick}
        title={`${event.isAllDay ? "종일" : event.startTime ?? ""} ${event.title}`}
        className={cn(
          "ring-inset focus-visible:ring-ring/40 flex w-full items-center gap-1.5 truncate rounded-sm px-1.5 py-[3px] text-left text-[11px] leading-tight ring-1 transition focus-visible:ring-2 focus-visible:outline-none",
          dept.pillBg,
          dept.pillText,
          dept.pillRing,
          isHoliday && "font-medium",
          "hover:brightness-95 dark:hover:brightness-110"
        )}
      >
        {!event.isAllDay && event.startTime && (
          <span className="font-mono text-[10px] tabular-nums opacity-80">
            {event.startTime}
          </span>
        )}
        {event.isAllDay && (
          <span className="text-[10px] font-medium uppercase opacity-70">
            종일
          </span>
        )}
        <span className="truncate">{event.title}</span>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "ring-inset focus-visible:ring-ring/40 group flex w-full flex-col gap-1 rounded-md px-2.5 py-2 text-left ring-1 transition focus-visible:ring-2 focus-visible:outline-none",
        dept.pillBg,
        dept.pillRing,
        "hover:brightness-95 dark:hover:brightness-110"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "font-mono text-[11px] tabular-nums",
            dept.pillText,
            "opacity-80"
          )}
        >
          {event.isAllDay ? "종일" : event.startTime}
        </span>
        <span
          className={cn("rounded px-1.5 text-[10px] font-medium", dept.pillText)}
        >
          {event.rawDepartment || "-"}
        </span>
      </div>
      <p className={cn("text-sm leading-snug font-medium", dept.pillText)}>
        {event.title}
      </p>
      {event.note && (
        <p className="text-muted-foreground line-clamp-2 text-xs">
          {event.note}
        </p>
      )}
    </button>
  )
}
