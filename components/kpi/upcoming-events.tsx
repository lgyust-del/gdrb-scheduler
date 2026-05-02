"use client"

import { format } from "date-fns"
import { ko } from "date-fns/locale"

import { ScrollArea } from "@/components/ui/scroll-area"
import { DEPARTMENTS } from "@/data/departments"
import { daysUntil } from "@/lib/date"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  today: Date
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
}

const WINDOW_DAYS = 7

export function UpcomingEvents({ today, events, onSelect }: Props) {
  const todayIso = format(today, "yyyy-MM-dd")
  const upcoming = events
    .filter((e) => e.date >= todayIso)
    .filter((e) => daysUntil(e.date, today) <= WINDOW_DAYS)
    .slice(0, 8)

  return (
    <div className="bg-card flex flex-col gap-3 rounded-lg border p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
            다가오는 일정
          </p>
          <p className="text-xs">앞으로 {WINDOW_DAYS}일 이내</p>
        </div>
        <span className="text-muted-foreground text-xs tabular-nums">
          {upcoming.length}건
        </span>
      </div>

      <ScrollArea className="-mx-1 max-h-[280px] pr-1">
        <ul className="flex flex-col">
          {upcoming.map((event) => {
            const dept = DEPARTMENTS[event.departmentKey]
            const diff = daysUntil(event.date, today)
            const diffLabel =
              diff === 0 ? "오늘" : diff === 1 ? "내일" : `${diff}일 뒤`

            return (
              <li key={event.id}>
                <button
                  onClick={() => onSelect(event)}
                  className="hover:bg-accent/40 focus-visible:bg-accent/40 group relative flex w-full items-start gap-3 rounded-md px-2 py-2 text-left transition focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      dept.dot
                    )}
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground font-mono text-[11px] tabular-nums">
                        {format(new Date(event.date), "M.d (E)", { locale: ko })} ·{" "}
                        {event.isAllDay ? "종일" : event.startTime}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium",
                          diff === 0
                            ? "bg-foreground text-background"
                            : "text-muted-foreground bg-muted"
                        )}
                      >
                        {diffLabel}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-sm leading-snug">
                      {event.title}
                    </p>
                  </div>
                </button>
              </li>
            )
          })}
          {upcoming.length === 0 && (
            <li className="text-muted-foreground py-6 text-center text-xs">
              앞으로 {WINDOW_DAYS}일 동안 일정이 없습니다.
            </li>
          )}
        </ul>
      </ScrollArea>
    </div>
  )
}
