// @ts-nocheck
import React from 'react';
import './Comp.css';

const groups = [
  ['Frontend', 'React, TypeScript, JavaScript, Bootstrap'],
  ['Backend', 'Laravel, PHP, Python, REST API'],
  ['Data & Tools', 'MySQL, NoSQL, Odoo, Git, GitHub'],
  ['Languages', 'Arabic (native), French, English'],
];

function Comp() {
  return (
    <div className="skills">
      <h2>Skills & languages<span>.</span></h2>
      <div className="skills-grid">
        {groups.map(([title, text]) => (
          <div className="skills-col" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Comp;