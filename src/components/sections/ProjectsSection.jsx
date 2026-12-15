import React from "react";
import { PROJECTS } from "../../configs/constants";
import ProjectCard from "../ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="block section-reveal">
      <div className="label">PERSONAL PROJECTS</div>
      {PROJECTS.map((project) => <ProjectCard project={project} key={project.title} />)}
    </section>
  );
}
