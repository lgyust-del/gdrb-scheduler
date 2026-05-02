"use client"

import * as React from "react"

import { DEPARTMENTS, ALL_DEPARTMENT_KEYS } from "@/data/departments"
import type { DepartmentKey, ScheduleEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  events: ScheduleEvent[]
}

export function DepartmentDistribution({ events }: Props) {
  const counts = React.useMemo(() => {
    const map = new Map<DepartmentKey, number>()
    for (const key of ALL_DEPARTMENT_KEYS) map.set(key, 0)
    for (const event of events) {
      map.set(event.departmentKey, (map.get(event.departmentKey) ?? 0) + 1)
    }
    return Array.from(map.entries())
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
  }, [events])

  const max = counts[0]?.[1] ?? 1

  return (
    <div className="bg-card flex flex-col gap-3 rounded-lg border p-5">
      <div>
        <p className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase">
          부서별 분포
        </p>
        <p className="text-xs">총 {events.length}건의 일정 기준</p>
      </div>

      <ul className="flex flex-col gap-2">
        {counts.map(([key, count]) => {
          const dept = DEPARTMENTS[key]
          const ratio = count / max
          return (
            <li key={key} className="flex items-center gap-3 text-xs">
              <span className="text-foreground w-20 shrink-0 truncate font-medium">
                {dept.label}
              </span>
              <div className="bg-muted relative h-1.5 flex-1 overflow-hidden rounded-full">
                <div
                  className={cn("absolute inset-y-0 left-0 rounded-full", dept.dot)}
                  style={{ width: `${Math.max(ratio * 100, 6)}%` }}
                />
              </div>
              <span className="text-muted-foreground w-6 shrink-0 text-right tabular-nums">
                {count}
              </span>
            </li>
          )
        })}
        {counts.length === 0 && (
          <li className="text-muted-foreground py-3 text-center text-xs">
            데이터 없음
          </li>
        )}
      </ul>
    </div>
  )
}
