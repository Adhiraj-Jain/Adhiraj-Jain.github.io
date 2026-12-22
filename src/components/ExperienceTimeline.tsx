import { workContent } from "@/lib/content";
import { durationLabel, isOngoing, shortPeriod, shortPlace } from "@/lib/format";
import { Duration } from "./Duration";

/** Vertical timeline. Each role is collapsed until opened; hovering highlights it. */
export function ExperienceTimeline() {
  return (
    <div>
      <h2 className="t">Experience</h2>
      <div className="xp">
        {workContent.map((company) => (
          <div key={company.company}>
            <div className="xp-co">{company.company}</div>
            <ol>
              {company.positions.map((p) => {
                const now = isOngoing(p.period);
                const initial = durationLabel(p.period);
                return (
                  <li className={`xp-role${now ? " now" : ""}`} key={p.title + p.period}>
                    <details>
                      <summary>
                        <span className="xp-main">
                          <b>{p.title}</b>
                          <span className="xp-meta">
                            <span>{shortPlace(p.location)}</span>
                            <span className="xp-when">
                              {shortPeriod(p.period)}
                              {initial && (
                                <>
                                  {" · "}
                                  <span className="xp-dur">{now ? <Duration period={p.period} initial={initial} /> : initial}</span>
                                </>
                              )}
                            </span>
                          </span>
                        </span>
                        <span className="chev" aria-hidden>▾</span>
                      </summary>
                      <div className="xp-body">
                        {p.highlights?.length ? (
                          <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                        ) : (
                          <p>{p.summary}</p>
                        )}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
