import { useState } from "react";
import "./textinputs.css";
import Results from "./Results.jsx";

export default function TextInputs() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const mockData = {
    matchScore: 70,
    matchedSkills: ["JavaScript", "React", "HTML", "CSS", "API"],
    missingSkills: ["TypeScript", "Backend Development", "UI-Testing"],
    suggestedBullets: [
      "Built Popcorn Butter, a movie app that showcases recent and upcoming movie trailers using React, Vite, and the TMDB API",
      "Built WhiteWalls Transportation, a luxury ride company site using React, React Router, and Stripe",
      "Built an e-commerce site using React, React Router, Stripe, and Supabase for backend data",
    ],
  };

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

      console.log(data);

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResults(mockData);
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
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="job_description"
          />
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            className="resume_input"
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
