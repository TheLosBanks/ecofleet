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
  const phone = (body.phone || "").slice(0, 60).trim();
  const organization = (body.organization || "").slice(0, 200).trim();
  const industry = (body.industry || "").slice(0, 120).trim();
  const locations = (body.locations || "").slice(0, 60).trim();
  const challenge = (body.challenge || "").slice(0, 500).trim();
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
          `Phone: ${phone || "(not provided)"}`,
          `Organization: ${organization || "(not provided)"}`,
          `Industry: ${industry || "(not provided)"}`,
          `Locations: ${locations || "(not provided)"}`,
          `Primary fleet challenge: ${challenge || "(not provided)"}`,
          ``,
          `Message:`,
          message || "(not provided)",
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("[contact] resend error", res.status, await res.text());
      return NextResponse.json({ error: "send failed" }, { status: 502 });
    }
  } else {
    console.log("[contact] (no email configured)", { name, email, phone, organization, industry, locations, challenge, message });
  }

  // Fire contact_submit event to tracker (best-effort)
  const crmUrl = process.env.CRM_TRACK_URL;
  const crmToken = process.env.INGEST_TOKEN;
  if (crmUrl && crmToken) {
    fetch(crmUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-ingest-token": crmToken },
      body: JSON.stringify({ source: "ecofleet", type: "contact_submit" }),
    }).catch(() => {});
  }

  return NextResponse.json({ ok: true });
}
