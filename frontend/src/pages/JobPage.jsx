import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { request, STATUSES } from "../api.js";

function JobPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    request(`/${id}`).then(setJob).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      setJob(await request(`/${id}`, { method: "PATCH", body: { status } }));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await request(`/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!job) return <p className="card focus">{error || "Loading..."}</p>;

  return (
    <section className="card focus">
      <Link to="/">← All jobs</Link>
      <span className={`pill ${job.status}`}>{job.status}</span>
      <h1>{job.title}</h1>
      <p className="muted">{job.company} · added {new Date(job.createdAt).toLocaleDateString()}</p>
      {/^https?:\/\//.test(job.applicationLink) && (
        <a href={job.applicationLink} target="_blank" rel="noreferrer">Open application ↗</a>
      )}
      <label>
        Status
        <select value={job.status} onChange={(e) => changeStatus(e.target.value)}>
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <button className="ghost" onClick={handleDelete}>Delete job</button>
      {error && <p className="notice" role="alert">{error}</p>}
    </section>
  );
}

export default JobPage;
