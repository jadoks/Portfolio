import React from 'react';

const projects = [
  {
    title: 'TESDA - Data Analytics NC III',
    desc: 'Completed a TESDA-registered 120-hour Data Analytics Level III training, building expertise in preparing and analyzing datasets, summarizing information, creating meaningful data visualizations, and applying statistical concepts to support informed decision-making while maintaining workplace quality and professional standards.',
  },

];

export default function Experience() {
  return (
    <div className="projects-grid">
      {projects.map((proj) => (
        <div key={proj.title} className="project">
          <strong>{proj.title}</strong>
          <p className="muted">{proj.desc}</p>
        </div>
      ))}
    </div>
  );
}