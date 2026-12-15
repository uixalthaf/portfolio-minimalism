import React from "react";
import { SKILL_GROUPS } from "../../configs/constants";

export default function SkillsSection() {
  return (
    <section id="skills" className="block section-reveal">
      <div className="label">SKILLS</div>
      <div className="skill-groups">
        {SKILL_GROUPS.map(({ title, skills }) => (
          <div className="skill-group" key={title}>
            <h3>{title}</h3>
            <p className="skills">{skills.join(", ")}</p>
          </div>
        ))}
      </div>
      <a className="personal-page-link" href="#/personal">This is me outside of the browser</a>
    </section>
  );
}
