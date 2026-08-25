import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p className="job-meta">{job.company} &middot; {job.location}</p>
      {job.salary && <p className="job-salary">{job.salary}</p>}
      <p className="job-desc">{job.description.slice(0, 120)}{job.description.length > 120 ? "..." : ""}</p>
      <Link to={`/jobs/${job._id}`} className="btn-link">View Details</Link>
    </div>
  );
}
