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

  const message = await client.messages.create({
    model: "claude-haiku-5-5",
    max_tokens: 4500,
    messages: [
      {
        role: "user",
        content: `
        Compare the resume to the job description below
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

  const replyText = textBlock.text;
  res.status(200).json({ reply: replyText });
}
