/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  communityContent, educationContent, siteContent, skillsContent,
} from "@/lib/content";

export function Hero() {
  const s = siteContent;
  return (
    <div className="hero">
      <div>
        <span className="badge"><i />{s.statusLine}</span>
        <h1 className="hello">{s.headline}</h1>
        <p className="tagline" aria-label={s.tagline}>
          {s.tagline.split(" · ").map((part, i) => (
            <span key={part}>{i > 0 && <i className="sep" aria-hidden>·</i>}{part}</span>
          ))}
        </p>
        <p className="lead">{s.lead}</p>
        <a className="btn pri" href="#projects">View projects</a>{" "}
        <a className="btn" href={s.resumePdf}>Download CV</a>{" "}
        {s.profiles.map((p) => (
          <a key={p.network} className="btn" href={p.url} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 2 }}>{p.network}</a>
        ))}
      </div>
      <div className="ph"><img src="/portrait.webp" alt={`Portrait of ${s.name}`} /></div>
    </div>
  );
}

export function FocusAreas() {
  return (
    <section id="work">
      <div className="areas">
        {siteContent.focusAreas.map((a) => (
          <div className="ar" key={a.title}><b>{a.title}</b><span>{a.text}</span></div>
        ))}
      </div>
    </section>
  );
}

export function Background() {
  const e = educationContent;
  return (
    <div>
      <h2 className="t">Education</h2>
      {e.education.map((x) => <div className="eduline" key={x.degree}><b>{x.degree}</b>{x.institution} · {x.period}</div>)}
      <h2 className="t" style={{ marginTop: 22 }}>Certifications</h2>
      {e.certifications.map((x) => <div className="eduline" key={x.name}><b>{x.name}</b>{x.institution} · {x.year}</div>)}
      <h2 className="t" style={{ marginTop: 22 }}>Community</h2>
      <div className="chips">{communityContent.map((c) => <span key={c.company}>{c.company}</span>)}</div>
    </div>
  );
}

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <div className="chips">{items.map((x) => <span key={x}>{x}</span>)}</div>
    </div>
  );
}

export function Skills() {
  const k = skillsContent;
  return (
    <section id="skills">
      <h2 className="t">Skills</h2>
      <div className="skgrid">
        <Group title="AI models" items={k.aiModels.map((m) => m.name)} />
        {k.aiTooling.map((g) => <Group key={g.label} title={g.label} items={g.tools.map((t) => t.name)} />)}
        <Group title={`AWS (${k.awsServiceCount} services)`} items={k.awsServices.flatMap((g) => g.skills)} />
        {Object.values(k.engineering).map((g) => <Group key={g.label} title={g.label} items={g.skills} />)}
      </div>
    </section>
  );
}

export function Contact() {
  const s = siteContent;
  return (
    <>
      <div className="cta" id="contact">
        <h2>Let&apos;s build something intelligent.</h2>
        <div>
          <a className="btn pri" href={s.resumePdf}>Download CV</a>
          {s.profiles.map((p) => <a key={p.network} className="btn" href={p.url} target="_blank" rel="noopener noreferrer">{p.network}</a>)}
        </div>
      </div>
      <footer>© {new Date().getFullYear()} {s.name} · <Link href="/photography">Photography</Link></footer>
    </>
  );
}
