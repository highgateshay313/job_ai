import { useState } from "react";
import "./textinputs.css";
import Results from "./Results.jsx";

export default function TextInputs() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState("");
  const [results, setResults] = useState(null);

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

  function handleInputInfo() {
    setResults(mockData);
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
        <button className="analyze_btn" onClick={handleInputInfo}>
          Analyze
        </button>
      </div>
      {results && <Results data={results} />}
    </section>
  );
}
