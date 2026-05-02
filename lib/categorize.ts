import type { CategoryMeta, EventCategory } from "@/lib/types"

const RULES: Array<{ test: RegExp; category: EventCategory }> = [
  { test: /공휴일|크리스마스|휴무|연말 대청소/, category: "holiday" },
  { test: /늦잠/, category: "personal" },
  { test: /만찬|종무식|이벤트/, category: "event" },
  { test: /교육|서약|기획$/, category: "training" },
  { test: /보고|발표|브리핑|결재/, category: "report" },
  { test: /점검|실사|업데이트/, category: "inspection" },
  { test: /회의|미팅|킥오프|논의|확정/, category: "meeting" },
]

export function categorize(title: string): EventCategory {
  const t = (title || "").trim()
  for (const r of RULES) {
    if (r.test.test(t)) return r.category
  }
  return "other"
}

export const CATEGORIES: Record<EventCategory, CategoryMeta> = {
  meeting: { key: "meeting", label: "회의", icon: "Users" },
  training: { key: "training", label: "교육", icon: "BookOpen" },
  report: { key: "report", label: "보고/발표", icon: "FileText" },
  inspection: { key: "inspection", label: "점검", icon: "ShieldCheck" },
  event: { key: "event", label: "이벤트", icon: "PartyPopper" },
  holiday: { key: "holiday", label: "휴무", icon: "TreePine" },
  personal: { key: "personal", label: "개인", icon: "User" },
  other: { key: "other", label: "기타", icon: "Circle" },
}

export const CATEGORY_ORDER: EventCategory[] = [
  "meeting",
  "training",
  "report",
  "inspection",
  "event",
  "holiday",
  "personal",
  "other",
]
