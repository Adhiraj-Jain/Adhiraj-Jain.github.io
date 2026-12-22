import type { Project } from "@/lib/types";
import { shortPeriod } from "@/lib/format";

export const CATEGORY_LABEL = { ai: "AI", technical: "Technical", finance: "Finance" } as const;
export const CATEGORY_COLOR = { ai: "#a78bfa", technical: "#3b82f6", finance: "#34d399" } as const;
const LINK_LABEL = { website: "View website", github: "Source on GitHub", report: "Read report", prototype: "Open prototype" } as const;

export const projectDate = (p: Project) => shortPeriod(p.date);

export function Tags({ items, max = 99 }: { items?: string[]; max?: number }) {
  if (!items?.length) return null;
  return <div className="tags">{items.slice(0, max).map((t) => <span key={t}>{t}</span>)}</div>;
}

export function ProjectLinks({ project }: { project: Project }) {
  const entries = Object.entries(project.links ?? {}) as [keyof typeof LINK_LABEL, string][];
  if (!entries.length) return null;
  return (
    <div className="links">
      {entries.map(([k, href]) => (
        <a key={k} className="btn" href={href} target="_blank" rel="noopener noreferrer">{LINK_LABEL[k] ?? k}</a>
      ))}
    </div>
  );
}
