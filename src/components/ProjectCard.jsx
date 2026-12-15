import React from "react";

export default function ProjectCard({ project }) {
  return (
    <a className="project-entry" href={project.url} target="_blank" rel="noopener noreferrer">
      <div className="project-copy">
        <div className="project-entry-heading">
          <div>
            <h3>{project.title}</h3>
            <span className="project-type">{project.type}</span>
          </div>
          <span className="project-visit">View live site</span>
        </div>
        <p>{project.description}</p>
        <div className="project-tech" aria-label="Technologies used">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
      <div className="project-art" role="img" aria-label="An open Korean study book with 안녕 written on the page">
        <span className="project-art-orb" aria-hidden="true" />
        <span className="project-art-spark" aria-hidden="true" />
        <span className="project-art-pencil" aria-hidden="true" />
        <span className="project-art-book" aria-hidden="true">
          <span className="project-art-page project-art-page-left"><i /><i /><i /></span>
          <span className="project-art-page project-art-page-right"><span className="project-art-hangul" lang="ko">안녕</span></span>
        </span>
      </div>
    </a>
  );
}
