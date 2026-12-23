// @ts-nocheck
import { FaHtml5, FaCss3Alt, FaReact } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiBootstrap, SiPhp, SiLaravel, SiPython, SiMysql, SiOdoo, SiGit } from 'react-icons/si';
import './TechSlider.css';

const techs = [
  ['HTML', FaHtml5, '#E34F26'], ['CSS', FaCss3Alt, '#1572B6'],
  ['JavaScript', SiJavascript, '#F7DF1E'], ['TypeScript', SiTypescript, '#3178C6'],
  ['React', FaReact, '#61DAFB'], ['Bootstrap', SiBootstrap, '#7952B3'],
  ['PHP', SiPhp, '#777BB4'], ['Laravel', SiLaravel, '#FF2D20'],
  ['Python', SiPython, '#3776AB'], ['MySQL', SiMysql, '#4479A1'],
  ['Odoo', SiOdoo, '#714B67'], ['Git', SiGit, '#F05032'],
];

export default function TechSlider() {
  return (
    <div className="tech-slider">
      <ul className="tech-track">
        {[...techs, ...techs].map(([name, Icon, color], i) => (
          <li key={i} title={name} aria-hidden={i >= techs.length}>
            <Icon aria-label={name} color={color} />
          </li>
        ))}
      </ul>
    </div>
  );
}