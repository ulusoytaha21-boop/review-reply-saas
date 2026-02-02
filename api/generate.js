export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { review, businessType, tone } = req.body;

  if (!review || !businessType || !tone) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const prompt = `
You are a professional Google Business Profile manager.

Write a reply under 70 words.

Business type: ${businessType}
Tone: ${tone}

Customer review:
"${review}"

Reply:
`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.5
      })
    });

    const data = await response.json();
    const reply = data.choices[0].message.content;

    res.status(200).json({ reply });

  } catch (error) {
    res.status(500).json({ error: "AI generation failed" });
  }
}
