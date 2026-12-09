/**
 * Next.js (App Router): app/api/signup/route.ts
 *
 *   npm install github:benzepeda/signup-shield
 *
 * Uses only the standard Request / Response, so it also works on other
 * fetch-style runtimes. Runs on the Node.js runtime (assessAsync does DNS).
 */
import { assessAsync } from "signup-shield";

export const runtime = "nodejs";

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";

  const risk = await assessAsync({
    email: String(body.email ?? ""),
    name: typeof body.name === "string" ? body.name : undefined,
    company: typeof body.company === "string" ? body.company : undefined,
    phone: typeof body.phone === "string" ? body.phone : undefined,
    country: typeof body.country === "string" ? body.country : undefined,
    // Many hosts add the visitor's country as a header; use yours if you have one.
    ipCountry: request.headers.get("x-vercel-ip-country") ?? undefined,
    ip,
    userAgent: request.headers.get("user-agent") ?? "",
    formStartedAt: Number(body.formStartedAt) || undefined,
    honeypot: typeof body.website === "string" ? body.website : undefined,
  });

  if (risk.level === "high") {
    return Response.json({ error: "signup_refused" }, { status: 403 });
  }
  if (risk.level === "medium" && typeof body.captchaToken !== "string") {
    // Ask the client to show a captcha and send the request again.
    return Response.json({ error: "captcha_required" }, { status: 428 });
  }

  // ... create the account here.
  return Response.json({ ok: true }, { status: 201 });
}
