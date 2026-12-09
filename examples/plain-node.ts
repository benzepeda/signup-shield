/**
 * Plain Node.js, no framework.
 *
 *   npm install github:benzepeda/signup-shield
 *   node --experimental-strip-types examples/plain-node.ts   (Node 22.6+), or compile with tsc
 *
 * Then: curl -X POST localhost:3000/signup -d '{"email":"ana@example.com","name":"Ana"}'
 * (curl itself is flagged by the user-agent signal, which is the point.)
 */
import { createServer } from "node:http";
import { assess } from "signup-shield";

const server = createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/signup") {
    res.writeHead(404).end();
    return;
  }
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw || "{}") as Record<string, string | undefined>;

  const risk = assess(
    {
      email: body.email ?? "",
      name: body.name,
      company: body.company,
      phone: body.phone,
      country: body.country,
      ip: req.socket.remoteAddress,
      userAgent: req.headers["user-agent"] ?? "",
      honeypot: body.website,
    },
    // Tune to your audience: e.g. B2B forms where people often use work VPNs.
    { weights: { "hosting-asn": 10 }, thresholds: { medium: 35, high: 65 } },
  );

  const status = risk.level === "high" ? 403 : risk.level === "medium" ? 428 : 201;
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(risk, null, 2));
});

server.listen(3000, () => console.log("POST http://localhost:3000/signup"));
