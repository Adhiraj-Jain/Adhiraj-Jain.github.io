const MONTHS: Record<string, string> = {
  January: "Jan", February: "Feb", March: "Mar", April: "Apr", June: "Jun", July: "Jul",
  August: "Aug", September: "Sep", October: "Oct", November: "Nov", December: "Dec",
};

/** "January, 2024 – Present" style strings become "Jan 2024 – now". */
export function shortPeriod(s: string): string {
  let out = s.replace(/ \(Part Time\)/i, "").replace(/,/g, "");
  for (const [long, short] of Object.entries(MONTHS)) out = out.replace(long, short);
  return out.replace("Present", "now");
}

export function shortPlace(s: string): string {
  return s.replace(", Australia", "").replace(/, (NSW|VIC)$/, "").replace(", India", "");
}

const MONTH_INDEX: Record<string, number> = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
};

/** "September 2025 – Present" -> { start, end (null = ongoing) }, as month counts. Returns null if unparseable. */
export function parsePeriod(period: string): { start: number; end: number | null } | null {
  const [a, b] = period.replace(/\(.*?\)/g, "").split(/[–-]/).map((x) => x.trim());
  const at = (s?: string) => {
    const m = s?.match(/([A-Za-z]+)\s+(\d{4})/);
    return m && MONTH_INDEX[m[1].toLowerCase()] !== undefined ? Number(m[2]) * 12 + MONTH_INDEX[m[1].toLowerCase()] : null;
  };
  const start = at(a);
  if (start === null) return null;
  if (!b || /present|now|current/i.test(b)) return { start, end: null };
  const end = at(b);
  return end === null ? null : { start, end };
}

export const isOngoing = (period: string) => parsePeriod(period)?.end === null;

/** "1 yr 4 mo" style length of a role (both end months counted). */
export function durationLabel(period: string, now: Date = new Date()): string {
  const p = parsePeriod(period);
  if (!p) return "";
  const end = p.end ?? now.getFullYear() * 12 + now.getMonth();
  const months = Math.max(end - p.start + 1, 1);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo` : ""].filter(Boolean).join(" ");
}
