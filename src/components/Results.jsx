import "./results.css";

export default function Results({ data }) {
  return (
    <div className="api_response_container">
      <p>Your Score: {data.matchScore}%</p>
      <div>
        <h2>Matched Skills</h2>
        <ul>
          {data.matchedSkills.map((item) => (
            <li key={item} className="skill_items">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Missing Skills</h2>
        <ul>
          {data.missingSkills.map((item) => (
            <li key={item} className="missing_skills">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Suggested Bullets</h2>
        <ul>
          {data.suggestedBullets.map((item) => (
            <li key={item} className="suggested_bullets">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
