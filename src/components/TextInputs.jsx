import { useState } from "react";
import "./textinputs.css";

export default function TextInputs() {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState("");

  function handleInputInfo() {
    console.log(jobDescription, resume);
  }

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
        <p>Your Score: {mockData.matchScore}%</p>
        <div>
          <h2>Matched Skills</h2>
          <ul>
            {mockData.matchedSkills.map((item) => (
              <li key={item} className="skill_items">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Missing Skills</h2>
          <ul>
            {mockData.missingSkills.map((item) => (
              <li key={item} className="missing_skills">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Suggested Bullets</h2>
          <ul>
            {mockData.suggestedBullets.map((item) => (
              <li key={item} className="suggested_bullets">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
