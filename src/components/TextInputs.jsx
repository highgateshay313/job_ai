import { useState } from "react";
import "./textinputs.css";
import Results from "./Results.jsx";

export default function TextInputs() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleInputInfo() {
    setError("");
    setResults(null);
    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription, resume }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container">
      <div className="input_container">
        <div className="input_div">
          <label htmlFor="description">Job Description</label>
          <textarea
            id="description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="job_description"
            placeholder="Paste a job description here..."
          />
          <label htmlFor="resume">Resume</label>
          <textarea
            id="resume"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            className="resume_input"
            placeholder="Paste your resume here..."
          />
        </div>
        <button
          className="analyze_btn"
          onClick={handleInputInfo}
          disabled={loading}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>
      {error ? <p className="error_message">{error}</p> : ""}
      {results && <Results data={results} />}
    </section>
  );
}
