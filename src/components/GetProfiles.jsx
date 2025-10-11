import React, { useEffect, useState } from "react";
import axios from "axios";
import ProfileCard from "./ProfileCard";
import "./styles.css";

const GetProfiles = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState([]);

  const fetchProfiles = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get("http://localhost:8080/mebook/profiles");
      const data = await response.data;
      console.log("backend data:", data);
      const items =
        data?.profiles ?? (Array.isArray(data) ? data : data ? [data] : []);
      setProfiles(items);
    } catch (e) {
      console.error("Error fetching data:", e);
      setError("Error connecting to backend");
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProfiles();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <button
        className="fetch-profiles-button"
        onClick={fetchProfiles}
        disabled={loading}
      >
        {loading ? "Loading..." : "Fetch Profiles"}
      </button>
      <div className="profiles-grid">
        {profiles.map((p) => (
          <ProfileCard
            key={p.id ?? `${p.firstName}-${p.lastName}`}
            profile={p}
          />
        ))}
      </div>
    </div>
  );
};

export default GetProfiles;
