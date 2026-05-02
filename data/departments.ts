import type { DepartmentKey, DepartmentMeta } from "@/lib/types"

/**
 * 부서별 컬러 토큰 — Tailwind 의 채도 낮은 50/100/600 계열을 사용.
 * 60-30-10 룰에서 30% 자리(보조 영역)에 사용되어 시각 노이즈를 줄이면서도
 * 카드/도트/뱃지에서 빠른 구분이 가능하도록 hue 를 분산시켰습니다.
 */
export const DEPARTMENTS: Record<DepartmentKey, DepartmentMeta> = {
  strategy: {
    key: "strategy",
    label: "경영기획",
    swatch: "bg-indigo-500",
    pillBg: "bg-indigo-50 dark:bg-indigo-950/40",
    pillText: "text-indigo-700 dark:text-indigo-300",
    pillRing: "ring-indigo-200/70 dark:ring-indigo-900/60",
    dot: "bg-indigo-500",
  },
  sales: {
    key: "sales",
    label: "영업",
    swatch: "bg-emerald-500",
    pillBg: "bg-emerald-50 dark:bg-emerald-950/40",
    pillText: "text-emerald-700 dark:text-emerald-300",
    pillRing: "ring-emerald-200/70 dark:ring-emerald-900/60",
    dot: "bg-emerald-500",
  },
  marketing: {
    key: "marketing",
    label: "마케팅",
    swatch: "bg-rose-500",
    pillBg: "bg-rose-50 dark:bg-rose-950/40",
    pillText: "text-rose-700 dark:text-rose-300",
    pillRing: "ring-rose-200/70 dark:ring-rose-900/60",
    dot: "bg-rose-500",
  },
  tech: {
    key: "tech",
    label: "IT 기술",
    swatch: "bg-cyan-500",
    pillBg: "bg-cyan-50 dark:bg-cyan-950/40",
    pillText: "text-cyan-700 dark:text-cyan-300",
    pillRing: "ring-cyan-200/70 dark:ring-cyan-900/60",
    dot: "bg-cyan-500",
  },
  design: {
    key: "design",
    label: "디자인/개발",
    swatch: "bg-fuchsia-500",
    pillBg: "bg-fuchsia-50 dark:bg-fuchsia-950/40",
    pillText: "text-fuchsia-700 dark:text-fuchsia-300",
    pillRing: "ring-fuchsia-200/70 dark:ring-fuchsia-900/60",
    dot: "bg-fuchsia-500",
  },
  hr: {
    key: "hr",
    label: "인사총무",
    swatch: "bg-amber-500",
    pillBg: "bg-amber-50 dark:bg-amber-950/40",
    pillText: "text-amber-700 dark:text-amber-300",
    pillRing: "ring-amber-200/70 dark:ring-amber-900/60",
    dot: "bg-amber-500",
  },
  finance: {
    key: "finance",
    label: "재무회계",
    swatch: "bg-teal-500",
    pillBg: "bg-teal-50 dark:bg-teal-950/40",
    pillText: "text-teal-700 dark:text-teal-300",
    pillRing: "ring-teal-200/70 dark:ring-teal-900/60",
    dot: "bg-teal-500",
  },
  operations: {
    key: "operations",
    label: "생산/물류",
    swatch: "bg-orange-500",
    pillBg: "bg-orange-50 dark:bg-orange-950/40",
    pillText: "text-orange-700 dark:text-orange-300",
    pillRing: "ring-orange-200/70 dark:ring-orange-900/60",
    dot: "bg-orange-500",
  },
  legal: {
    key: "legal",
    label: "구매/법무",
    swatch: "bg-violet-500",
    pillBg: "bg-violet-50 dark:bg-violet-950/40",
    pillText: "text-violet-700 dark:text-violet-300",
    pillRing: "ring-violet-200/70 dark:ring-violet-900/60",
    dot: "bg-violet-500",
  },
  global: {
    key: "global",
    label: "해외사업",
    swatch: "bg-lime-500",
    pillBg: "bg-lime-50 dark:bg-lime-950/40",
    pillText: "text-lime-700 dark:text-lime-300",
    pillRing: "ring-lime-200/70 dark:ring-lime-900/60",
    dot: "bg-lime-500",
  },
  rnd: {
    key: "rnd",
    label: "R&D",
    swatch: "bg-sky-500",
    pillBg: "bg-sky-50 dark:bg-sky-950/40",
    pillText: "text-sky-700 dark:text-sky-300",
    pillRing: "ring-sky-200/70 dark:ring-sky-900/60",
    dot: "bg-sky-500",
  },
  all: {
    key: "all",
    label: "전 부서",
    swatch: "bg-slate-500",
    pillBg: "bg-slate-100 dark:bg-slate-800/60",
    pillText: "text-slate-700 dark:text-slate-200",
    pillRing: "ring-slate-200/70 dark:ring-slate-700/60",
    dot: "bg-slate-500",
  },
  personal: {
    key: "personal",
    label: "개인",
    swatch: "bg-stone-400",
    pillBg: "bg-stone-100 dark:bg-stone-800/60",
    pillText: "text-stone-700 dark:text-stone-200",
    pillRing: "ring-stone-200/70 dark:ring-stone-700/60",
    dot: "bg-stone-400",
  },
  holiday: {
    key: "holiday",
    label: "휴무",
    swatch: "bg-red-500",
    pillBg: "bg-red-50 dark:bg-red-950/40",
    pillText: "text-red-700 dark:text-red-300",
    pillRing: "ring-red-200/70 dark:ring-red-900/60",
    dot: "bg-red-500",
  },
}

/**
 * 시트의 자유 형식 부서명을 캐노니컬 키로 매핑.
 * "/" 구분자가 있는 부서는 첫 토큰 기준으로 그룹화하되, 의미 있는 보조 부서는 따로 유지.
 */
const DEPARTMENT_RULES: Array<{ test: RegExp; key: DepartmentKey }> = [
  { test: /휴무|공휴일|크리스마스|^-$/, key: "holiday" },
  { test: /^나$|개인/, key: "personal" },
  { test: /전\s*부서/, key: "all" },
  { test: /해외/, key: "global" },
  { test: /R&D|연구|개발팀$/, key: "rnd" },
  { test: /디자인/, key: "design" },
  { test: /IT|정보|기술/, key: "tech" },
  { test: /마케팅/, key: "marketing" },
  { test: /영업/, key: "sales" },
  { test: /인사|총무/, key: "hr" },
  { test: /재무|회계/, key: "finance" },
  { test: /생산|물류|재고/, key: "operations" },
  { test: /법무|구매/, key: "legal" },
  { test: /경영|기획/, key: "strategy" },
]

export function classifyDepartment(raw: string): DepartmentKey {
  const trimmed = (raw || "").trim()
  if (!trimmed) return "all"
  for (const rule of DEPARTMENT_RULES) {
    if (rule.test.test(trimmed)) return rule.key
  }
  return "all"
}

export function splitDepartments(raw: string): string[] {
  if (!raw) return []
  return raw
    .split(/[\/,·]/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export const ALL_DEPARTMENT_KEYS = Object.keys(DEPARTMENTS) as DepartmentKey[]
