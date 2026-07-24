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

// Example protected route (proves the token works). Follow-up pages can reuse this pattern.
app.get("/api/me", (req, res) => {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Missing token." });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return res.json({ email: payload.sub, role: payload.role });
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
});

app.listen(PORT, () => {
  console.log(`\x1b[32m[BakeryInsight API]\x1b[0m listening on http://localhost:${PORT}`);
});
