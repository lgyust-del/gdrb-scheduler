"use client"

import * as React from "react"
import { addMonths, format, isSameDay, subMonths } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { EventPill } from "@/components/events/event-pill"
import { buildMonthMatrix, fmtMonthTitle, isInMonth, isWeekend } from "@/lib/date"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

const WEEKDAY_HEADER = ["월", "화", "수", "목", "금", "토", "일"]
const MAX_CELL_EVENTS = 3

type Props = {
  month: Date
  onMonthChange: (next: Date) => void
  today: Date
  selectedDate: Date | null
  onSelectDate: (date: Date) => void
  eventsByDate: Map<string, ScheduleEvent[]>
}

export function MonthView({
  month,
  onMonthChange,
  today,
  selectedDate,
  onSelectDate,
  eventsByDate,
}: Props) {
  const days = React.useMemo(() => buildMonthMatrix(month), [month])

  return (
    <div className="bg-card flex h-full flex-col rounded-lg border">
      {/* 월 네비게이션 */}
      <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
        <div className="flex items-baseline gap-3">
          <h2 className="text-lg font-semibold tracking-tight">
            {fmtMonthTitle(month)}
          </h2>
          <span className="text-muted-foreground text-xs">
            {format(month, "yyyy.MM")}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onMonthChange(today)}
            className="h-8 px-3 text-xs"
          >
            오늘
          </Button>
          <div className="flex">
            <Button
              variant="ghost"
              size="icon"
              aria-label="이전 달"
              onClick={() => onMonthChange(subMonths(month, 1))}
              className="size-8"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="다음 달"
              onClick={() => onMonthChange(addMonths(month, 1))}
              className="size-8"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* 요일 헤더 */}
      <div className="text-muted-foreground grid grid-cols-7 border-b text-[11px] font-medium">
        {WEEKDAY_HEADER.map((label, i) => (
          <div
            key={label}
            className={cn(
              "px-2 py-2 text-center uppercase",
              i === 5 && "text-blue-600 dark:text-blue-400",
              i === 6 && "text-red-600 dark:text-red-400"
            )}
          >
            {label}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 — 6주 × 7일 */}
      <div className="grid flex-1 grid-cols-7 grid-rows-6 divide-x divide-y">
        {days.map((day) => {
          const iso = format(day, "yyyy-MM-dd")
          const events = eventsByDate.get(iso) ?? []
          const inMonth = isInMonth(day, month)
          const isToday = isSameDay(day, today)
          const isSelected = selectedDate && isSameDay(day, selectedDate)
          const weekend = isWeekend(day)
          const isSunday = day.getDay() === 0

          const visible = events.slice(0, MAX_CELL_EVENTS)
          const hidden = events.length - visible.length

          return (
            <button
              key={iso}
              onClick={() => onSelectDate(day)}
              className={cn(
                "group focus-visible:ring-ring/40 flex h-full min-h-[110px] flex-col gap-1 px-1.5 py-1.5 text-left transition focus-visible:z-10 focus-visible:ring-2 focus-visible:outline-none",
                inMonth ? "bg-card" : "bg-muted/30",
                isSelected && "bg-accent/40",
                "hover:bg-accent/30"
              )}
            >
              <div className="flex items-center justify-between px-0.5">
                <span
                  className={cn(
                    "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs font-semibold tabular-nums",
                    !inMonth && "text-muted-foreground/60",
                    inMonth && weekend && isSunday && "text-red-600 dark:text-red-400",
                    inMonth && weekend && !isSunday && "text-blue-600 dark:text-blue-400",
                    isToday &&
                      "bg-foreground text-background ring-foreground/20 ring-2 ring-offset-1 ring-offset-background dark:ring-offset-background"
                  )}
                >
                  {day.getDate()}
                </span>
                {events.length > 0 && (
                  <span className="text-muted-foreground text-[10px] tabular-nums">
                    {events.length}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-0.5">
                {visible.map((event) => (
                  <EventPill
                    key={event.id}
                    event={event}
                    variant="compact"
                    onClick={() => onSelectDate(day)}
                  />
                ))}
                {hidden > 0 && (
                  <span className="text-muted-foreground px-1 pt-0.5 text-[10px] font-medium">
                    +{hidden} 더보기
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
