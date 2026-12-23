import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle.jsx";
import JobList from "./pages/JobList.jsx";
import JobPage from "./pages/JobPage.jsx";
import "@fontsource-variable/plus-jakarta-sans";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <header>
      <nav>
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          Job Tracker
        </Link>
        <span className="spacer" />
        <ThemeToggle />
      </nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<JobList />} />
        <Route path="/jobs/:id" element={<JobPage />} />
        <Route path="*" element={<div className="card focus"><h1>Page not found</h1><Link to="/">Back to all jobs</Link></div>} />
      </Routes>
    </main>
  </BrowserRouter>
);
