import { NextResponse } from "next/server";
import { BRAND } from "@/lib/brand";

export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if ((body.company_hp || "").trim()) return NextResponse.json({ ok: true });

  const name = (body.name || "").slice(0, 200).trim();
  const email = (body.email || "").slice(0, 200).trim();
  const organization = (body.organization || "").slice(0, 200).trim();
  const industry = (body.industry || "").slice(0, 120).trim();
  const message = (body.message || "").slice(0, 3000).trim();

  if (!name || !email) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (apiKey && to && from) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New inquiry: ${organization || name}`,
        text: [
          `New inquiry from the ${BRAND.name} website`,
          ``,
          `Name: ${name}`,
          `Email: ${email}`,
          `Organization: ${organization || "—"}`,
          `Industry: ${industry || "—"}`,
          ``,
          `Message:`,
          message || "—",
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("[contact] resend error", res.status, await res.text());
      return NextResponse.json({ error: "send failed" }, { status: 502 });
    }
  } else {
    console.log("[contact] (no email configured)", { name, email, organization, industry, message });
  }

  return NextResponse.json({ ok: true });
}
