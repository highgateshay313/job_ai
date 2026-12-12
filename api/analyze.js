import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export default async function analyze(req, res) {
  console.log("Key loaded:", !!process.env.ANTHROPIC_API_KEY);

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Use POST" });
  }

  const { jobDescription, resume } = req.body;

  if (!jobDescription || !resume) {
    return res.status(400).json({ error: "Both fields are required" });
  }

  try {
    const message = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 4500,
      messages: [
        {
          role: "user",
          content: `
        Compare the resume to the job description below.
        Please respond with only a JSON object: no markdown, no explination before or after.
        Here is an example of what the shape should look like:

           {
    "matchScore": 70,
    "matchedSkills": ["JavaScript", "React", "HTML", "CSS", "API"],
    "missingSkills": ["TypeScript", "Backend Development", "UI-Testing"],
    "suggestedBullets": [
      "Built Popcorn Butter, a movie app that showcases recent and upcoming movie trailers using React, Vite, and the TMDB API",
      "Built WhiteWalls Transportation, a luxury ride company site using React, React Router, and Stripe",
      "Built an e-commerce site using React, React Router, Stripe, and Supabase for backend data"
    ]
  }

  matchScore: a number from 0 to 100 for how well the resume fits the job
  matchedSkills: Should list all of the skills from the resume that matches in the job description.
  missingSkills: Should list all of the skills that are missing from the resume that is listed on the job description.
  suggestedBullets: rewrite the existing bullets using the job description's wording and only use experience that's actually in the resume, with nothing invented.

         <resume> ${resume} </resume>
         <job_description> ${jobDescription} </job_description>`,
        },
      ],
    });
    console.log(message);

    const textBlock = message.content.find((block) => block.type === "text");

    if (!textBlock) {
      return res
        .status(500)
        .json({ error: "Something went wrong, please try again!" });
    }

    const analysis = JSON.parse(textBlock.text);
    res.status(200).json(analysis);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong please try again!" });
    return;
  }
}
