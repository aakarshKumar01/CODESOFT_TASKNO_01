import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import JobCard from "../components/JobCard";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/jobs").then((res) => setJobs(res.data.slice(0, 6)));
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Find your next job, or your next hire</h1>
        <p>Browse open roles or post a job in minutes.</p>
        <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
      </section>

      <section>
        <h2>Featured Jobs</h2>
        <div className="job-grid">
          {jobs.length === 0 && <p>No jobs posted yet. Check back soon!</p>}
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </section>
    </div>
  );
}
