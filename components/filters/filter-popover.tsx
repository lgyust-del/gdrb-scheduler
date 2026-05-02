"use client"

import * as React from "react"
import { Filter, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { DEPARTMENTS } from "@/data/departments"
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/categorize"
import type { DepartmentKey, EventCategory } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  availableDepartments: DepartmentKey[]
  selectedDepartments: Set<DepartmentKey>
  onToggleDepartment: (key: DepartmentKey) => void
  selectedCategories: Set<EventCategory>
  onToggleCategory: (key: EventCategory) => void
  onClear: () => void
}

export function FilterPopover({
  availableDepartments,
  selectedDepartments,
  onToggleDepartment,
  selectedCategories,
  onToggleCategory,
  onClear,
}: Props) {
  const activeCount = selectedDepartments.size + selectedCategories.size

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 gap-1.5 px-3 text-xs"
        >
          <Filter className="size-3.5" />
          필터
          {activeCount > 0 && (
            <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
              {activeCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-medium">필터</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            disabled={activeCount === 0}
            className="h-7 px-2 text-xs"
          >
            <X className="mr-1 size-3" /> 초기화
          </Button>
        </div>

        <div className="space-y-4 px-4 py-3">
          <div>
            <p className="text-muted-foreground mb-2 text-[11px] font-medium tracking-wider uppercase">
              부서
            </p>
            <div className="flex flex-wrap gap-1.5">
              {availableDepartments.map((key) => {
                const dept = DEPARTMENTS[key]
                const active = selectedDepartments.has(key)
                return (
                  <button
                    key={key}
                    onClick={() => onToggleDepartment(key)}
                    className={cn(
                      "ring-inset focus-visible:ring-ring/40 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ring-1 transition focus-visible:ring-2 focus-visible:outline-none",
                      active
                        ? cn(dept.pillBg, dept.pillText, "ring-current/40")
                        : "bg-card text-muted-foreground border-border hover:bg-accent ring-border"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        active ? dept.dot : "bg-muted-foreground/40"
                      )}
                    />
                    {dept.label}
                  </button>
                )
              })}
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-muted-foreground mb-2 text-[11px] font-medium tracking-wider uppercase">
              카테고리
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_ORDER.map((key) => {
                const cat = CATEGORIES[key]
                const active = selectedCategories.has(key)
                return (
                  <button
                    key={key}
                    onClick={() => onToggleCategory(key)}
                    className={cn(
                      "ring-inset focus-visible:ring-ring/40 rounded-full px-2.5 py-1 text-xs ring-1 transition focus-visible:ring-2 focus-visible:outline-none",
                      active
                        ? "bg-foreground text-background ring-foreground"
                        : "bg-card text-muted-foreground border-border hover:bg-accent ring-border"
                    )}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
