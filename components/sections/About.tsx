import { about, aboutMore, cv, jobs, skills, tools } from "@/lib/content";
import { Face } from "../Faces";
import { Roll, Words } from "../Text";
import ToolLogo from "../ToolLogo";

// The giant row of tools, the about text, then experience, skills and the CV.
export default function About() {
  return (
    <>
      <div className="belt over" aria-hidden="true" data-bg="#F5F3EF" data-ink="#111113" data-name="About">
        <div id="belt">{[...tools, ...tools].map((t, i) => <span key={i}><ToolLogo name={t} />{t}</span>)}</div>
      </div>

      <section className="about" id="about" data-bg="#F5F3EF" data-ink="#111113" data-name="About">
        <div className="over">
          <p className="big" id="read"><Words>{about}</Words></p>
          <div className="more">{aboutMore.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        {/* The real photo lives here; the hero shows the avatar. */}
        <div className="dock" data-front="photo" data-rear="about" data-tilt="8"><Face id="photo" /></div>
      </section>

      <section className="past over" data-bg="#F5F3EF" data-ink="#111113" data-name="Experience" aria-label="Experience">
        <ul>{jobs.map((j) => <li key={j.place}><b>{j.place}</b><span>{j.what}</span></li>)}</ul>
        <ul className="skills" aria-label="Skills">{skills.map((s) => <li key={s.group}><b>{s.group}</b><span>{s.items}</span></li>)}</ul>
        <a className="go" href={cv} target="_blank" rel="noopener"><Roll>Download CV</Roll></a>
      </section>
    </>
  );
}
