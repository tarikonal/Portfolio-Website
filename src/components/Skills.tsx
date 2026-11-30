import { useMemo, useState } from "react";
import { skills } from "../data";
import { useReveal } from "../hooks/useReveal";

const groups = ["Tümü", "Backend", "Frontend", "Data", "Ops", "Other"] as const;

export function Skills() {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState<(typeof groups)[number]>("Tümü");

  const filtered = useMemo(
    () =>
      active === "Tümü" ? skills : skills.filter((skill) => skill.group === active),
    [active],
  );

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="container reveal">
        <p className="section-label">Yetenekler</p>
        <h2 className="section-title">Araç çantam</h2>
        <p className="section-lead">
          Filtreleyerek bakın — hover ile her teknoloji hafifçe öne çıkar.
        </p>

        <div className="skill-filters" role="tablist" aria-label="Yetenek grupları">
          {groups.map((group) => (
            <button
              key={group}
              role="tab"
              aria-selected={active === group}
              className={`skill-filter ${active === group ? "is-active" : ""}`}
              onClick={() => setActive(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="skill-grid">
          {filtered.map((skill) => (
            <button key={skill.name} className="skill-chip" type="button">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-group">{skill.group}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
