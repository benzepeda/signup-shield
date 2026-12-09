/**
 * Express: score POST /signup before creating the account.
 *
 *   npm install express github:benzepeda/signup-shield
 *
 * high   -> 403, the sign-up is refused
 * medium -> 428 until the client sends a solved captcha
 * low    -> the account is created
 */
import express, { type NextFunction, type Request, type Response } from "express";
import { assess, type AssessResult } from "signup-shield";

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("trust proxy", true); // so req.ip is the client, not your load balancer

// Sign-ups per IP in the last hour. Use Redis or your database in production.
const recentByIp = new Map<string, number>();

declare module "express-serve-static-core" {
  interface Request {
    signupRisk?: AssessResult;
  }
}

function signupShield(req: Request, res: Response, next: NextFunction) {
  const body = req.body ?? {};
  const ip = req.ip ?? "";
  const risk = assess({
    email: String(body.email ?? ""),
    name: body.name,
    company: body.company,
    phone: body.phone,
    country: body.country,
    ip,
    userAgent: req.get("user-agent") ?? "",
    // Rendered into a hidden input when the form is served. Signing it (HMAC)
    // stops bots from sending a fake start time.
    formStartedAt: Number(body.form_started_at) || undefined,
    honeypot: body.website, // hidden field: <input name="website" tabindex="-1" autocomplete="off">
    recentSignupsFromIp: recentByIp.get(ip) ?? 0,
  });
  req.signupRisk = risk;

  if (risk.level === "high") {
    return res.status(403).json({ error: "signup_refused" });
  }
  if (risk.level === "medium" && !verifyCaptcha(body.captcha_token)) {
    return res.status(428).json({ error: "captcha_required" });
  }
  recentByIp.set(ip, (recentByIp.get(ip) ?? 0) + 1);
  next();
}

// Plug in your captcha provider here.
function verifyCaptcha(token: unknown): boolean {
  return typeof token === "string" && token.length > 0;
}

app.post("/signup", signupShield, (req, res) => {
  // ... create the account. Keep req.signupRisk for later review if you like.
  res.status(201).json({ ok: true, score: req.signupRisk?.score });
});

app.listen(3000, () => console.log("http://localhost:3000"));
