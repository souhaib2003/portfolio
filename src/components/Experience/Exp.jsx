// @ts-nocheck
import React from 'react';
import './Exp.css';

const experience = [
  ['Sep – Dec 2026', 'Full Stack Developer (Intern)', 'Atlas Nova Solutions', 'React interfaces, Laravel REST APIs, MySQL databases and maintenance.'],
  ['Apr – Dec 2024', 'Odoo Developer', 'OBEXIA · Casablanca', 'Customizing Odoo to client needs in an agile team.'],
  ['Mar – Apr 2023', 'Software Development Intern', 'NANO PLUS · Casablanca', 'Backend development with Laravel.'],
];

const education = [
  ['2021 – 2023', 'Specialized Technician in Digital Development', 'OFPPT, ISTA NTIC', 'Diploma obtained in 2025.'],
];

function List({ title, rows }) {
  return (
    <>
      <h2>{title}<span>.</span></h2>
      {rows.map(([date, role, place, text]) => (
        <div className="exp-row" key={date}>
          <p className="exp-date">{date}</p>
          <div>
            <h3>{role}</h3>
            <strong>{place}</strong>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </>
  );
}

function Exp() {
  return (
    <div className="exp">
      <List title="Experience" rows={experience} />
      <List title="Education" rows={education} />
    </div>
  );
}

export default Exp;