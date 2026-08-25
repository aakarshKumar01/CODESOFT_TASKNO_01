import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: user?.company || "", location: "", description: "", salary: "" });
  const [error, setError] = useState("");
  const [applicants, setApplicants] = useState({}); // jobId -> applications

  useEffect(() => {
    if (!user) navigate("/login");
    else if (user.role !== "employer") navigate("/candidate");
  }, [user]);

  const fetchJobs = () => {
    api.get("/jobs/mine").then((res) => setJobs(res.data));
  };

  useEffect(() => {
    if (user?.role === "employer") fetchJobs();
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/jobs", form);
      setForm({ title: "", company: user?.company || "", location: "", description: "", salary: "" });
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Could not post job");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this job posting?")) return;
    await api.delete(`/jobs/${id}`);
    fetchJobs();
  };

  const toggleApplicants = async (jobId) => {
    if (applicants[jobId]) {
      setApplicants((prev) => ({ ...prev, [jobId]: undefined }));
      return;
    }
    const res = await api.get(`/applications/job/${jobId}`);
    setApplicants((prev) => ({ ...prev, [jobId]: res.data }));
  };

  return (
    <div>
      <h1>Employer Dashboard</h1>

      <section>
        <h2>Post a New Job</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Job Title
            <input type="text" name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            Company
            <input type="text" name="company" value={form.company} onChange={handleChange} required />
          </label>
          <label>
            Location
            <input type="text" name="location" value={form.location} onChange={handleChange} required />
          </label>
          <label>
            Salary (optional)
            <input type="text" name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. $60,000 - $80,000" />
          </label>
          <label>
            Description
            <textarea rows="5" name="description" value={form.description} onChange={handleChange} required />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary">Post Job</button>
        </form>
      </section>

      <section>
        <h2>Your Job Postings</h2>
        {jobs.length === 0 && <p>You haven't posted any jobs yet.</p>}
        {jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h3>{job.title}</h3>
            <p className="job-meta">{job.location}</p>
            <div className="row-actions">
              <button onClick={() => toggleApplicants(job._id)}>
                {applicants[job._id] ? "Hide Applicants" : "View Applicants"}
              </button>
              <button className="btn-danger" onClick={() => handleDelete(job._id)}>Delete</button>
            </div>
            {applicants[job._id] && (
              <ul className="applicant-list">
                {applicants[job._id].length === 0 && <li>No applicants yet.</li>}
                {applicants[job._id].map((app) => (
                  <li key={app._id}>
                    <strong>{app.candidate.name}</strong> ({app.candidate.email}) &mdash;{" "}
                    <a href={app.resumePath} target="_blank" rel="noreferrer">View Resume</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
