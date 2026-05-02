"use client"

import * as React from "react"
import { format, isSameDay, isWeekend } from "date-fns"
import { ko } from "date-fns/locale"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { EventPill } from "@/components/events/event-pill"
import { DEPARTMENTS } from "@/data/departments"
import { CATEGORIES } from "@/lib/categorize"
import { longWeekday } from "@/lib/date"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  date: Date | null
  today: Date
  events: ScheduleEvent[]
}

export function DayDetailSheet({
  open,
  onOpenChange,
  date,
  today,
  events,
}: Props) {
  if (!date) return null

  const isToday = isSameDay(date, today)
  const weekend = isWeekend(date)

  const allDayEvents = events.filter((e) => e.isAllDay)
  const timedEvents = events.filter((e) => !e.isAllDay)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader className="border-b px-6 pt-6 pb-4">
          <div className="flex items-baseline gap-3">
            <span
              className={cn(
                "text-3xl font-semibold tabular-nums",
                weekend && date.getDay() === 0 && "text-red-600 dark:text-red-400",
                weekend && date.getDay() === 6 && "text-blue-600 dark:text-blue-400"
              )}
            >
              {format(date, "M월 d일", { locale: ko })}
            </span>
            <span className="text-muted-foreground text-sm">
              {longWeekday(date)}
            </span>
            {isToday && (
              <Badge variant="default" className="ml-1 px-1.5 py-0 text-[10px]">
                오늘
              </Badge>
            )}
          </div>
          <SheetTitle className="sr-only">
            {format(date, "yyyy년 M월 d일", { locale: ko })} 일정
          </SheetTitle>
          <SheetDescription className="text-xs">
            등록된 일정 {events.length}건
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-5 p-6">
            {events.length === 0 && (
              <div className="text-muted-foreground rounded-md border border-dashed py-10 text-center text-sm">
                이 날짜에 등록된 일정이 없습니다.
              </div>
            )}

            {allDayEvents.length > 0 && (
              <Section title="종일">
                {allDayEvents.map((e) => (
                  <DayEventCard key={e.id} event={e} />
                ))}
              </Section>
            )}

            {timedEvents.length > 0 && (
              <Section title="시간 일정">
                <div className="border-border/60 relative ml-2 border-l pl-5">
                  {timedEvents.map((e) => (
                    <div key={e.id} className="relative pb-3 last:pb-0">
                      <span className="bg-foreground absolute top-3 -left-[26px] size-2 rounded-full ring-4 ring-background" />
                      <div className="text-muted-foreground mb-1.5 font-mono text-xs tabular-nums">
                        {e.startTime}
                      </div>
                      <DayEventCard event={e} />
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  )
}

function DayEventCard({ event }: { event: ScheduleEvent }) {
  const dept = DEPARTMENTS[event.departmentKey]
  const cat = CATEGORIES[event.category]

  return (
    <div
      className={cn(
        "ring-inset rounded-md border px-3 py-2.5 ring-1",
        dept.pillBg,
        dept.pillRing
      )}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className={cn(
            "text-[10px] font-medium tracking-wider uppercase",
            dept.pillText
          )}
        >
          {event.rawDepartment || "일정"}
        </span>
        <span className="text-muted-foreground text-[10px]">·</span>
        <span className="text-muted-foreground text-[10px]">{cat.label}</span>
      </div>
      <p className={cn("text-sm leading-snug font-medium", dept.pillText)}>
        {event.title}
      </p>
      {event.note && (
        <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
          {event.note}
        </p>
      )}
    </div>
  )
}
