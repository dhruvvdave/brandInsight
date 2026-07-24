import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const {
  PORT = 4000,
  AUTH_EMAIL,
  AUTH_PASSWORD,
  JWT_SECRET = "dev-secret-change-me",
  TOKEN_TTL = "8h",
} = process.env;

if (!AUTH_EMAIL || !AUTH_PASSWORD) {
  console.warn(
    "\x1b[33m[warn]\x1b[0m AUTH_EMAIL / AUTH_PASSWORD not set in .env — login will always fail."
  );
}

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Login: validates against the single credential pair in .env
app.post("/api/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  const emailMatches =
    typeof AUTH_EMAIL === "string" &&
    email.trim().toLowerCase() === AUTH_EMAIL.trim().toLowerCase();
  const passwordMatches = password === AUTH_PASSWORD;

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const token = jwt.sign({ sub: email, role: "user" }, JWT_SECRET, {
    expiresIn: TOKEN_TTL,
  });

  return res.json({
    token,
    user: { email: AUTH_EMAIL },
  });
});

// Middleware: require a valid Bearer token, attach the decoded user to req.
function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Missing token." });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

// Example protected route (proves the token works). Follow-up pages can reuse this pattern.
app.get("/api/me", requireAuth, (req, res) => {
  res.json({ email: req.user.sub, role: req.user.role });
});

// Lightweight AI assistant. Returns a templated answer about a trend.
// Swap this body for a real Claude API call when ready.
app.post("/api/ai/ask", requireAuth, (req, res) => {
  const { trend, question } = req.body ?? {};
  if (!question) {
    return res.status(400).json({ message: "A question is required." });
  }

  const t = trend ? `"${trend}"` : "this trend";
  const answer =
    `Here's my read on ${t}: based on the interest-over-time signal and current ` +
    `market saturation, the momentum looks consistent with the trend classification ` +
    `shown on the card. For "${question}" — the key levers are distribution timing, ` +
    `differentiation, and how fast the 12-month average is closing on the current line. ` +
    `Connect a live model to this endpoint (backend/server.js → /api/ai/ask) for ` +
    `deeper, data-grounded answers.`;

  res.json({ trend: trend ?? null, answer });
});

app.listen(PORT, () => {
  console.log(`\x1b[32m[BakeryInsight API]\x1b[0m listening on http://localhost:${PORT}`);
});
