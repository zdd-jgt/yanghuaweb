import type { Flower } from "@/components/flower/flower-card";

// ─── Difficulty mapping ────────────────────────────────────

/** Maps DB Chinese difficulty values → FlowerCard English enum keys */
export const DIFFICULTY_MAP: Record<string, Flower["difficulty"]> = {
  简单: "easy",
  中等: "medium",
  困难: "hard",
};

/** Badge style config (canonical — English-keyed) */
export const difficultyConfig: Record<
  Flower["difficulty"],
  { label: string; className: string }
> = {
  easy: {
    label: "简单",
    className:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  medium: {
    label: "中等",
    className:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  hard: {
    label: "困难",
    className:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
};

// ─── Category mapping ──────────────────────────────────────

/** English URL slug → DB Chinese category value */
export const CATEGORY_TYPE_MAP: Record<string, string> = {
  foliage: "观叶植物",
  succulent: "多肉植物",
  flowering: "开花植物",
  indoor: "室内植物",
  outdoor: "室外植物",
};

/** DB Chinese category value → English URL slug (reverse of CATEGORY_TYPE_MAP) */
export const REVERSE_CATEGORY_TYPE_MAP: Record<string, string> =
  Object.fromEntries(
    Object.entries(CATEGORY_TYPE_MAP).map(([slug, label]) => [label, slug]),
  );

// ─── Normalizers ───────────────────────────────────────────

/** Normalize a raw DB flower record into the FlowerCard-compatible Flower type */
export function normalizeFlower(raw: Record<string, unknown>): Flower {
  return {
    id: Number(raw.id),
    name: raw.name as string,
    type: raw.type as string,
    difficulty:
      DIFFICULTY_MAP[raw.difficulty as string] ??
      (raw.difficulty as Flower["difficulty"]),
    image: (raw.image as string) ?? undefined,
    description: raw.description as string,
  };
}

// ─── Image helpers ─────────────────────────────────────────

/**
 * Generate an inline SVG data URI to use as a placeholder image.
 * @param width  Desired placeholder width in px
 * @param height Desired placeholder height in px
 */
export function getFallbackImage(width = 300, height = 200): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'><rect width='${width}' height='${height}' fill='%23f0f0f0'/><text x='${width / 2}' y='${height / 2 + 5}' text-anchor='middle' fill='%23999' font-size='14'>暂无图片</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
