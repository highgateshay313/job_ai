import "./results.css";

export default function Results({ data }) {
  let scoreColor;

  if (data.matchScore >= 70) {
    scoreColor = "score_green";
  } else if (data.matchScore >= 40) {
    scoreColor = "score_orange";
  } else {
    scoreColor = "score_red";
  }

  return (
    <div className="api_response_container">
      <p className={scoreColor}>Your Score: {data.matchScore}%</p>
      <div>
        <h2>Matched Skills</h2>
        <ul className="skill_tag">
          {data.matchedSkills.map((item) => (
            <li key={item} className="tag matched_skills">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Missing Skills</h2>
        <ul className="skill_tag">
          {data.missingSkills.map((item) => (
            <li key={item} className="tag missing_skills">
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
