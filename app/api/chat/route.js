import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Put your key in .env.local
});

export async function POST(request) {
  try {
    const { message } = await request.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // Free + fast model
      messages: [
        { role: "system", content: "You are a helpful AI assistant." },
        { role: "user", content: message },
      ],
    });

    return Response.json({
      response: completion.choices[0]?.message?.content || "No response",
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed request", details: error.message },
      { status: 500 }
    );
  }
}
