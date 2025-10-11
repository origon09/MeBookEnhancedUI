import React from "react";
import "../css/activityCardStyle.css";

function ActivityCard({ title, description }) {
  return (
    <div className="activity-card">
      <h2 className="activity-header">ActivityCard</h2>
      <h3 className="activity-title">{title}</h3>
      <p className="activity-description">{description}</p>
    </div>
  );
}

export default ActivityCard;
