import { useEffect, useState } from "react";
import api from "../api/axios";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = (params = {}) => {
    setLoading(true);
    api.get("/jobs", { params }).then((res) => {
      setJobs(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <h1>Job Listings</h1>
      <SearchBar onSearch={fetchJobs} />
      {loading ? (
        <p>Loading jobs...</p>
      ) : (
        <div className="job-grid">
          {jobs.length === 0 && <p>No jobs match your search.</p>}
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
