import React from "react";
import SectionCard from "./SectionCard";
import "./sectionStyles.css";

function SectionBar({ active, onSelect }) {
  return (
    <nav className="section-bar">
      <ul className="sections-list">
        <li className="section-item">
          <button className="section-button">
            {" "}
            <SectionCard title="Users" description="" />
          </button>
        </li>
        <li className="section-item">
          <button className="section-button">
            {" "}
            <SectionCard title="Clubs" description="" />
          </button>
        </li>
        <li className="section-item">
          <button className="section-button">
            {" "}
            <SectionCard title="Events" description="" />
          </button>
        </li>
        <li className="section-item">
          <button className="section-button">
            {" "}
            <SectionCard title="Settings" description="" />
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default SectionBar;
