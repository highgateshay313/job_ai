import { useState } from "react";
import "./textInputs.css";

export default function TextInputs() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState("");

  const mockData = {
    matchScore: 70,
    matchedSkills: ["JavaScript", "React", "HTML", "CSS", "API"],
    missingSkills: ["TypeScript", "Backend Development", "UI-Testing"],
    suggestedBullets: [
      "Built Popcorn Butter, a movie app that showcases most recent and upcoming movie trailers using React, Vite, and the TMDB API",
      "Built WhiteWallsTransportation, A transportation company that focuses on luxury rides. Using React, react-router, and Stripe",
      "Built Inspires, an e-commerence site using React, react-router, Stripe, and supabase for the backend data structure",
    ],
  };

  function handleInputInfo() {
    console.log(jobDescription, resume);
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

      <div className="api_response_container">
        <div className="results">
          <p>{mockData.matchScore}%</p>
        </div>
      </div>
    </section>
  );
}
