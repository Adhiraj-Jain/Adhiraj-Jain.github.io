"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/types";
import { CATEGORY_LABEL, ProjectLinks, Tags, projectDate } from "./ProjectParts";

/**
 * Featured projects as four compact cards, then every other project as a small card.
 * Clicking any card opens its write-up in one shared window (a native <dialog>).
 */
export function ProjectsSection({ featured, rest }: { featured: Project[]; rest: Project[] }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  const all = [...featured, ...rest];
  const project = all.find((p) => p.slug === openSlug) ?? null;
  const cats = (["ai", "technical", "finance"] as const).filter((c) => rest.some((p) => p.category === c));
  const shown = rest.filter((p) => filter === "all" || p.category === filter);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <>
      <div className="fa">
        {featured.map((p) => (
          <button key={p.slug} className={`fc cat-${p.category}`} onClick={() => setOpenSlug(p.slug)}>
            <span className="fim"><img src={p.image} alt="" /></span>
            <span className="fbody">
              <small>{projectDate(p)} · {CATEGORY_LABEL[p.category]}</small>
              <span className="ftitle">{p.title}</span>
              <span className="faim">{p.aim || p.summary[0]}</span>
              <Tags items={p.tech} max={3} />
            </span>
          </button>
        ))}
      </div>

      <div className="mh" style={{ marginTop: 34 }}>
        <h3 className="t" style={{ fontSize: 16, color: "var(--mute)", margin: 0 }}>More projects</h3>
        <div className="chipbar" role="group" aria-label="Filter projects">
          {(["all", ...cats] as const).map((c) => (
            <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>
              {c !== "all" && <i className={`cat-${c}`} aria-hidden />}
              {c === "all" ? "All" : CATEGORY_LABEL[c]} {c === "all" ? rest.length : rest.filter((p) => p.category === c).length}
            </button>
          ))}
        </div>
      </div>

      <div className="sg">
        {shown.map((p) => (
          <button key={p.slug} className={`sc cat-${p.category}`} onClick={() => setOpenSlug(p.slug)}>
            <span className="sct"><i className="dot" aria-hidden /><small>{projectDate(p)}</small></span>
            <span className="sctitle">{p.title}</span>
            <Tags items={p.tech} max={2} />
          </button>
        ))}
      </div>

      <dialog
        ref={ref}
        className={`pm${project ? ` cat-${project.category}` : ""}`}
        aria-labelledby="pm-title"
        onClose={() => setOpenSlug(null)}
        onClick={(e) => { if (e.target === ref.current) setOpenSlug(null); }}
      >
        {project && (
          <>
            <button className="x" aria-label="Close" onClick={() => setOpenSlug(null)}>✕</button>
            <div className="pmimg"><img src={project.image} alt="" /></div>
            <div className="pb">
              <small>{projectDate(project)} · {CATEGORY_LABEL[project.category]}</small>
              <h3 id="pm-title">{project.title}</h3>
              <p>{project.summary[0]}</p>
              {project.aim && (<><h4>Aim</h4><p>{project.aim}</p></>)}
              {project.details?.length ? (
                <>
                  <h4>Details</h4>
                  <ul>{project.details.map((d) => <li key={d}>{d}</li>)}</ul>
                </>
              ) : null}
              {project.tech?.length ? (<><h4>Tech</h4><Tags items={project.tech} /></>) : null}
              <ProjectLinks project={project} />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
