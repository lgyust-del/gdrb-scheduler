"use client"

import * as React from "react"
import { parseISO } from "date-fns"

import { Topbar } from "@/components/layout/topbar"
import { MonthView } from "@/components/calendar/month-view"
import { DayDetailSheet } from "@/components/calendar/day-detail-sheet"
import { FilterPopover } from "@/components/filters/filter-popover"
import { CommandSearch } from "@/components/filters/command-search"
import { TodayCard } from "@/components/kpi/today-card"
import { KpiCards } from "@/components/kpi/kpi-cards"
import { DepartmentDistribution } from "@/components/kpi/department-distribution"
import { UpcomingEvents } from "@/components/kpi/upcoming-events"

import { groupEventsByDate, loadEvents } from "@/lib/events-source"
import { fmtMonthTitle } from "@/lib/date"
import type { DepartmentKey, EventCategory, ScheduleEvent } from "@/lib/types"

/**
 * 데모 시드 데이터가 2025년 12월 기준이므로 "오늘" 을 12월 안의 날짜로 고정합니다.
 * 실제 라이브 데이터로 교체할 때는 new Date() 로 바꾸면 됩니다.
 */
const DEMO_TODAY = parseISO("2025-12-15")
const DEMO_DEFAULT_MONTH = parseISO("2025-12-01")

export default function DashboardPage() {
  const allEvents = React.useMemo(() => loadEvents(), [])

  const [month, setMonth] = React.useState<Date>(DEMO_DEFAULT_MONTH)
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(DEMO_TODAY)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)

  const [selectedDepartments, setSelectedDepartments] = React.useState<
    Set<DepartmentKey>
  >(new Set())
  const [selectedCategories, setSelectedCategories] = React.useState<
    Set<EventCategory>
  >(new Set())

  const filteredEvents = React.useMemo(() => {
    return allEvents.filter((e) => {
      if (
        selectedDepartments.size > 0 &&
        !selectedDepartments.has(e.departmentKey)
      ) {
        return false
      }
      if (
        selectedCategories.size > 0 &&
        !selectedCategories.has(e.category)
      ) {
        return false
      }
      return true
    })
  }, [allEvents, selectedDepartments, selectedCategories])

  const eventsByDate = React.useMemo(
    () => groupEventsByDate(filteredEvents),
    [filteredEvents]
  )

  const availableDepartments = React.useMemo<DepartmentKey[]>(() => {
    const set = new Set<DepartmentKey>()
    for (const e of allEvents) set.add(e.departmentKey)
    return Array.from(set)
  }, [allEvents])

  function toggleDepartment(key: DepartmentKey) {
    setSelectedDepartments((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function toggleCategory(key: EventCategory) {
    setSelectedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function clearFilters() {
    setSelectedDepartments(new Set())
    setSelectedCategories(new Set())
  }

  function handleSelectDate(date: Date) {
    setSelectedDate(date)
    setSheetOpen(true)
  }

  function handleSelectEvent(event: ScheduleEvent) {
    const target = parseISO(event.date)
    setMonth(target)
    setSelectedDate(target)
    setSheetOpen(true)
    setSearchOpen(false)
  }

  const selectedEvents = React.useMemo(() => {
    if (!selectedDate) return []
    const iso = `${selectedDate.getFullYear()}-${String(
      selectedDate.getMonth() + 1
    ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`
    return eventsByDate.get(iso) ?? []
  }, [eventsByDate, selectedDate])

  return (
    <div className="bg-background min-h-svh">
      <Topbar
        monthLabel={fmtMonthTitle(month)}
        totalCount={filteredEvents.length}
        onOpenSearch={() => setSearchOpen(true)}
        filterTrigger={
          <FilterPopover
            availableDepartments={availableDepartments}
            selectedDepartments={selectedDepartments}
            onToggleDepartment={toggleDepartment}
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            onClear={clearFilters}
          />
        }
      />

      <main className="mx-auto w-full max-w-[1480px] px-4 py-5 md:px-6">
        <div className="grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* 좌측 인사이트 패널 */}
          <aside className="flex flex-col gap-4">
            <TodayCard today={DEMO_TODAY} upcoming={filteredEvents} />
            <KpiCards events={filteredEvents} />
            <UpcomingEvents
              today={DEMO_TODAY}
              events={filteredEvents}
              onSelect={handleSelectEvent}
            />
            <DepartmentDistribution events={filteredEvents} />
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              데이터 출처: 2025년 12월 골든래빗 일정 (시드).
              <br />
              검색 <kbd className="bg-muted rounded px-1 font-mono">⌘K</kbd>,
              테마 전환 <kbd className="bg-muted rounded px-1 font-mono">D</kbd>
            </p>
          </aside>

          {/* 우측 메인 캘린더 */}
          <section className="min-h-[720px]">
            <MonthView
              month={month}
              onMonthChange={setMonth}
              today={DEMO_TODAY}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              eventsByDate={eventsByDate}
            />
          </section>
        </div>
      </main>

      <DayDetailSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        date={selectedDate}
        today={DEMO_TODAY}
        events={selectedEvents}
      />

      <CommandSearch
        open={searchOpen}
        onOpenChange={setSearchOpen}
        events={filteredEvents}
        onSelectEvent={handleSelectEvent}
      />
    </div>
  )
}
