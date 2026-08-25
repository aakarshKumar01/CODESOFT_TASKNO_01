import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api.get(`/jobs/${id}`).then((res) => setJob(res.data));
  }, [id]);

  if (!job) return <p>Loading...</p>;

  return (
    <div className="job-detail">
      <h1>{job.title}</h1>
      <p className="job-meta">{job.company} &middot; {job.location}</p>
      {job.salary && <p className="job-salary">{job.salary}</p>}
      <p style={{ whiteSpace: "pre-wrap" }}>{job.description}</p>

      {(!user || user.role === "candidate") && (
        <Link to={`/jobs/${job._id}/apply`} className="btn-primary">
          Apply Now
        </Link>
      )}
      {user && user.role === "employer" && (
        <p className="hint">Log in as a candidate to apply for this job.</p>
      )}
    </div>
  );
}
