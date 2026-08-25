import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function CandidateDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    if (!user) navigate("/login");
    else if (user.role !== "candidate") navigate("/employer");
  }, [user]);

  useEffect(() => {
    if (user?.role === "candidate") {
      api.get("/applications/mine").then((res) => setApplications(res.data));
    }
  }, [user]);

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>

      <section>
        <h2>Your Profile</h2>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </section>

      <section>
        <h2>Your Applications</h2>
        {applications.length === 0 && <p>You haven't applied to any jobs yet.</p>}
        {applications.map((app) => (
          <div className="job-card" key={app._id}>
            <h3>{app.job?.title}</h3>
            <p className="job-meta">{app.job?.company} &middot; {app.job?.location}</p>
            <p>Status: <span className={`status status-${app.status}`}>{app.status}</span></p>
            <p className="hint">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
