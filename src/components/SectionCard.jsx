import React from "react";
import "./sectionStyles.css";

const SectionCard = ({ title, description, to, children, onClick }) => {
  return (
    <section className="section-card" onClick={onClick}>
      <div className="section-body">
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-desc">{description}</p>}
        {children}
      </div>
      {to && (
        <a
          className="section-link"
          href={to}
          onClick={(e) => e.stopPropagation()}
        >
          Go
        </a>
      )}
    </section>
  );
};

export default SectionCard;
