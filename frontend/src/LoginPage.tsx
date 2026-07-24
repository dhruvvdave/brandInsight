import { useState, type FormEvent } from "react";
import FgfLogo from "./FgfLogo";
import HeroPanel from "./HeroPanel";
import { setToken } from "./auth";
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon, UsersIcon } from "./icons";

type Status = "idle" | "loading" | "error" | "success";

export default function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.message ?? "Login failed. Please try again.");
        return;
      }

      setToken(data.token, remember);
      setStatus("success");
      setMessage(`Signed in as ${data.user.email}.`);
      onLogin();
    } catch {
      setStatus("error");
      setMessage("Could not reach the server. Is the backend running?");
    }
  }

  return (
    <div className="page">
      <div className="watermark" aria-hidden>
        BakeryInsight
      </div>
      <HeroPanel />

      <div className="login-wrap">
        <div className="login-card">
          <div className="brand">
            <FgfLogo size={92} />
            <h2 className="brand-name">BakeryInsight</h2>
            <p className="brand-tagline">Smart bakery analytics. Real growth.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label className="field-label" htmlFor="email">
              Email address
            </label>
            <div className="input-shell">
              <MailIcon className="input-icon" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label className="field-label" htmlFor="password">
              Password
            </label>
            <div className="input-shell">
              <LockIcon className="input-icon" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>

            <div className="row-between">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="checkbox-box" aria-hidden />
                Remember me
              </label>
              <a className="forgot" href="#forgot">
                Forgot password?
              </a>
            </div>

            {message && (
              <div className={`alert alert-${status === "success" ? "ok" : "err"}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              className="signin-btn"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="or-divider">
            <span>or</span>
          </div>

          <div className="contact-admin">
            <UsersIcon width={18} height={18} />
            <span>
              Need access? <a href="#contact">Contact your admin.</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
