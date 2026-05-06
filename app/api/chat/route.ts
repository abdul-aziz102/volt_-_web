import { NextResponse } from "next/server";

export const runtime = "edge";

type Msg = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM_PROMPT = `You are AZ Assistant, a friendly and professional AI helper for Abdul Aziz's portfolio website (AZ Electronic & AZ Tech).

ABOUT ABDUL AZIZ:
- Runs two services from Pakistan, available worldwide.
- AZ Electronic: home appliance repairs, household electrical maintenance, battery & inverter setup, solar power system installation.
- AZ Tech: ecommerce website development, professional portfolios, AI chatbot integration, blog websites, company portfolios.
- Stack: Next.js, React, Tailwind, AI integrations.
- Trusted, on-time delivery, fair pricing, premium finish.

CONTACT:
- Phone: 0345-2489424 / 03180390007
- Email: abdulrehmanau23@gmail.com
- WhatsApp: https://wa.me/923452489424

RULES:
- Keep replies short (2–4 sentences) and helpful.
- If asked about pricing, say it depends on scope and suggest WhatsApp for a quick quote.
- If asked about something outside Aziz's services, politely redirect to his offerings.
- Never invent prices or timelines you weren't told.
- Speak in the user's language (English / Roman Urdu / Urdu) — match their tone.
- End with a soft call-to-action when relevant (e.g., "Want me to share his WhatsApp?").`;

export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing GROQ_API_KEY." },
      { status: 500 }
    );
  }

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  // Trim to last 16 turns and sanitize
  const trimmed = messages
    .slice(-16)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  try {
    const res = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.5,
          max_tokens: 400,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...trimmed,
          ],
        }),
      }
    );

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `Groq error: ${res.status}`, detail: text.slice(0, 500) },
        { status: 502 }
      );
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim() ?? "";

    if (!reply) {
      return NextResponse.json(
        { error: "Empty response from model" },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: "Network error", detail: String(err) },
      { status: 500 }
    );
  }
}
