// @ts-nocheck
import "./Header.css";
import React, { useEffect, useState } from "react";

const links = [
  ["#about", "About"],
  ["#skills", "Skills"],
  ["#experience", "Experience"],
  ["#projects", "Projects"],
  ["#contact", "Contact"],
];

function Header() {
  const [showModal, setShowModal] = useState(false);

  // Dark Mode by default
  const [theme, setTheme] = useState(
    localStorage.getItem("curentMode") || "dark"
  );

  useEffect(() => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
    localStorage.setItem("curentMode", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const closeModal = () => setShowModal(false);

  return (
    <header className="flex">

      {/* Mobile menu */}
      <button
        className="menu icon-menu flex"
        onClick={() => setShowModal(true)}
        aria-label="Open menu"
      />

      <div></div>

      {/* Desktop Navigation */}
      <nav>
        <ul className="flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="mode flex"
        aria-label="Toggle theme"
      >
        <span className={theme === "dark" ? "icon-moon-o" : "icon-sun"}></span>
      </button>

      {/* Mobile Modal */}
      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <button
                className="icon-close"
                onClick={closeModal}
                aria-label="Close menu"
              />
            </li>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={closeModal}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

    </header>
  );
}

export default Header;