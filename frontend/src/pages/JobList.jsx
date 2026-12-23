import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request, STATUSES } from "../api.js";

const empty = { title: "", company: "", applicationLink: "" };

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(empty);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request("/")
      .then(setJobs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const job = await request("/", { method: "POST", body: form });
      setJobs([job, ...jobs]);
      setForm(empty);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const count = (status) => jobs.filter((job) => job.status === status).length;
  const shown = filter === "all" ? jobs : jobs.filter((job) => job.status === filter);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Your applications</h1>
          <p className="muted">{jobs.length} tracked so far</p>
        </div>
      </div>

      <div className="stats">
        {["all", ...STATUSES].map((status) => (
          <button
            key={status}
            className={filter === status ? "stat active" : "stat"}
            aria-pressed={filter === status}
            onClick={() => setFilter(status)}
          >
            <strong>{status === "all" ? jobs.length : count(status)}</strong>
            <span>{status}</span>
          </button>
        ))}
      </div>

      <div className="layout">
        <form className="card" onSubmit={handleSubmit}>
          <h2>Add a job</h2>
          <label>Title<input name="title" placeholder="Frontend developer" value={form.title} onChange={handleChange} required /></label>
          <label>Company<input name="company" placeholder="Acme" value={form.company} onChange={handleChange} required /></label>
          <label>Application link<input name="applicationLink" type="url" placeholder="https://" value={form.applicationLink} onChange={handleChange} /></label>
          <button>Add job</button>
          {error && <p className="notice" role="alert">{error}</p>}
        </form>

        <div className="list">
          {loading && <p className="muted">Loading...</p>}
          {!loading && shown.length === 0 && <p className="card muted">No jobs here yet.</p>}
          {shown.map((job) => (
            <Link className="card job" to={`/jobs/${job._id}`} key={job._id}>
              <span className="avatar">{job.company[0].toUpperCase()}</span>
              <span className="info">
                <strong>{job.title}</strong>
                <span className="muted">{job.company}</span>
              </span>
              <span className={`pill ${job.status}`}>{job.status}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default JobList;
