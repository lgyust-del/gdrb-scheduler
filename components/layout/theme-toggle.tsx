"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="테마 전환"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="h-9 w-9"
        >
          {mounted ? (
            isDark ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )
          ) : (
            <span className="block size-4" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        테마 전환 <kbd className="ml-1 text-[10px] opacity-70">D</kbd>
      </TooltipContent>
    </Tooltip>
  )
}
