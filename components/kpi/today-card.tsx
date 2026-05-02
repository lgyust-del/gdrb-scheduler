"use client"

import { format } from "date-fns"
import { ko } from "date-fns/locale"

import { daysUntil } from "@/lib/date"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  today: Date
  upcoming: ScheduleEvent[]
}

export function TodayCard({ today, upcoming }: Props) {
  const todayIso = format(today, "yyyy-MM-dd")
  const todaysEvents = upcoming.filter((e) => e.date === todayIso)
  const nextUp = upcoming.find((e) => e.date >= todayIso) ?? null

  const dayLabel = format(today, "M월 d일", { locale: ko })
  const weekdayLabel = format(today, "EEEE", { locale: ko })
  const isWeekend = today.getDay() === 0 || today.getDay() === 6

  return (
    <div className="bg-card flex flex-col gap-3 rounded-lg border p-5">
      <div className="flex items-baseline justify-between">
        <div className="flex flex-col">
          <span className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
            오늘
          </span>
          <span
            className={cn(
              "mt-0.5 text-2xl font-semibold tracking-tight",
              isWeekend && today.getDay() === 0 && "text-red-600 dark:text-red-400",
              isWeekend && today.getDay() === 6 && "text-blue-600 dark:text-blue-400"
            )}
          >
            {dayLabel}
            <span className="text-muted-foreground ml-2 text-sm font-normal">
              {weekdayLabel}
            </span>
          </span>
        </div>
        <span className="bg-muted text-muted-foreground rounded-md px-2 py-1 font-mono text-[10px] tabular-nums">
          {format(today, "yyyy")}
        </span>
      </div>

      <div className="text-muted-foreground flex items-center gap-2 text-xs">
        {todaysEvents.length > 0 ? (
          <span>
            오늘 일정{" "}
            <span className="text-foreground font-semibold">
              {todaysEvents.length}건
            </span>
          </span>
        ) : (
          <span>오늘 등록된 일정이 없습니다.</span>
        )}
        {nextUp && nextUp.date !== todayIso && (
          <>
            <span className="opacity-50">·</span>
            <span>
              다음:{" "}
              <span className="text-foreground font-medium">
                {format(new Date(nextUp.date), "M/d", { locale: ko })}
              </span>
              <span className="ml-1 opacity-70">
                ({daysUntil(nextUp.date, today)}일 뒤)
              </span>
            </span>
          </>
        )}
      </div>
    </div>
  )
}
