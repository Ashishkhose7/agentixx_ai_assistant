import { NextResponse } from "next/server";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const text = (payload?.query || "").trim();
  if (!text) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }

  const token =
    process.env.HF_TOKEN ||
    process.env.HUGGINGFACE_TOKEN ||
    process.env.AI_BASE_APP ||
    process.env.ai_base_app;

  if (!token) {
    return NextResponse.json(
      { error: "Missing Hugging Face token" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [{ role: "user", content: text }],
        max_tokens: 2084,
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: data?.error?.message || data?.error || "Hugging Face error",
          details: data,
        },
        { status: response.status }
      );
    }

    const answer = data?.choices?.[0]?.message?.content || "";
    return NextResponse.json({ answer });
  } catch (error) {
    return NextResponse.json({ error: "Request failed" }, { status: 500 });
  }
}
