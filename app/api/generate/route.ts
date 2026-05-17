import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { title, unitName } = await request.json();

    if (!title || !unitName) {
      return NextResponse.json(
        { error: "Missing title or unitName" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const prompt = `You are a biology and bioinformatics professor writing concise exam-focused study notes for a student.

Chapter: "${title}" (${unitName})

Write comprehensive study notes covering all key subtopics of this chapter. Use only these HTML tags: <h3>, <p>, <ul>, <li>, <strong>, <table>, <tr>, <th>, <td>.
- Use <h3> for each major subtopic heading
- Bold key terms with <strong>
- Use tables for comparisons where appropriate
- Be thorough, clear, and exam-ready
- No preamble or closing remarks`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Anthropic API error:", error);
      return NextResponse.json(
        { error: "Failed to generate notes" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const html = data.content.map((b: any) => b.text || "").join("");

    return NextResponse.json({ html });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
