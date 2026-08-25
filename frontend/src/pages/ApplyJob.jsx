import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function ApplyJob() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`).then((res) => setJob(res.data));
  }, [id]);

  if (!user) {
    return (
      <div>
        <p>Please <a href="/login">log in</a> as a candidate to apply.</p>
      </div>
    );
  }
  if (user.role !== "candidate") {
    return <p>Only candidates can apply for jobs.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!resume) {
      setError("Please attach your resume (PDF or Word document).");
      return;
    }
    const formData = new FormData();
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);

    try {
      await api.post(`/applications/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess(true);
      setTimeout(() => navigate("/candidate"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  if (success) {
    return <p>Application submitted! You'll be notified about updates. Redirecting...</p>;
  }

  return (
    <div>
      <h1>Apply for {job ? job.title : "..."}</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Cover Letter (optional)
          <textarea
            rows="6"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Tell the employer why you're a great fit..."
          />
        </label>
        <label>
          Resume (PDF or Word, max 5MB)
          <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn-primary">Submit Application</button>
      </form>
    </div>
  );
}
