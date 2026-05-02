"use client"

import * as React from "react"
import { CalendarDays, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/layout/theme-toggle"

type TopbarProps = {
  monthLabel: string
  totalCount: number
  onOpenSearch: () => void
  filterTrigger?: React.ReactNode
}

export function Topbar({
  monthLabel,
  totalCount,
  onOpenSearch,
  filterTrigger,
}: TopbarProps) {
  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[1480px] items-center gap-3 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <span className="bg-foreground text-background flex size-7 items-center justify-center rounded-md">
            <CalendarDays className="size-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">
              골든래빗 일정
            </span>
            <span className="text-muted-foreground text-[11px]">
              {monthLabel} · 일정 {totalCount}건
            </span>
          </div>
        </div>

        <Separator orientation="vertical" className="mx-2 h-6" />

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenSearch}
          className="text-muted-foreground hover:text-foreground hidden min-w-64 justify-between gap-2 md:inline-flex"
        >
          <span className="flex items-center gap-2">
            <Search className="size-3.5" />
            일정 검색
          </span>
          <kbd className="bg-muted text-muted-foreground rounded border px-1.5 py-0.5 font-mono text-[10px]">
            ⌘K
          </kbd>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenSearch}
          aria-label="검색"
          className="md:hidden"
        >
          <Search className="size-4" />
        </Button>

        <div className="ml-auto flex items-center gap-1.5">
          {filterTrigger}
          <Badge variant="outline" className="hidden font-mono lg:inline-flex">
            v0.1 MVP
          </Badge>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
