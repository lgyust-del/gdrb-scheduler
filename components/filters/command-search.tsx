"use client"

import * as React from "react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { DEPARTMENTS } from "@/data/departments"
import type { ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  events: ScheduleEvent[]
  onSelectEvent: (event: ScheduleEvent) => void
}

export function CommandSearch({
  open,
  onOpenChange,
  events,
  onSelectEvent,
}: Props) {
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"
      if (isCmdK) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="일정 검색"
      description="일정 제목, 부서, 메모를 검색합니다."
    >
      <CommandInput placeholder="일정 제목, 부서, 메모 검색..." />
      <CommandList>
        <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
        <CommandGroup heading="일정">
          {events.map((event) => {
            const dept = DEPARTMENTS[event.departmentKey]
            return (
              <CommandItem
                key={event.id}
                value={`${event.title} ${event.rawDepartment} ${event.note} ${event.date}`}
                onSelect={() => onSelectEvent(event)}
                className="flex items-start gap-3"
              >
                <span
                  className={cn("mt-1.5 size-2 shrink-0 rounded-full", dept.dot)}
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">
                    {event.title}
                  </span>
                  <span className="text-muted-foreground truncate text-xs">
                    {format(new Date(event.date), "M월 d일 (E)", { locale: ko })} ·{" "}
                    {event.isAllDay ? "종일" : event.startTime} ·{" "}
                    {event.rawDepartment}
                  </span>
                </div>
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
