// @ts-nocheck
import React from "react";
import "./Footer.css";

const links = [
  ["#about", "About"],
  ["#skills", "Skills"],
  ["#experience", "Experience"],
  ["#projects", "Projects"],
  ["#contact", "Contact"],
];

const Footer = () => {
  return (
    <footer className="flex">

      <ul className="flex">
        {links.map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>

      <p>
        © 2026 Souhaib. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;