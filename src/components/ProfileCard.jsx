import React from "react";
import "./styles.css";

const ProfileCard = ({ profile }) => {
  const { id, firstName, lastName, email, state } = profile;
  return (
    <div
      className="profile-card"
      role="article"
      aria-labelledby={`profile-${id}`}
    >
      {
        <div className={`profile-name`} id={`profile-${id}`}>
          {firstName ?? "Unknown"} {lastName ?? ""}
        </div>
      }
      {email && <div className="profile-email">{email}</div>}
      {state && <div className="profile-state">{state}</div>}
    </div>
  );
};

export default ProfileCard;
