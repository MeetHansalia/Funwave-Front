"use client";

import { useActionState, useMemo } from "react";
import { login } from "@/app/actions/auth";
import { DEMO_ACCOUNTS, ROLE_LABELS, ROLES } from "@/lib/definitions";
import { ThemeToggle } from "@/app/components/theme-toggle";

const initialState = undefined;

function HexIcons() {
  return (
    <div className="login-hex-cluster" aria-hidden="true">
      <svg className="login-hex login-hex-planet" viewBox="0 0 120 120">
        <path
          d="M60 8 L104 34 V86 L60 112 L16 86 V34 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="60"
          cy="58"
          r="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <ellipse
          cx="60"
          cy="58"
          rx="32"
          ry="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          transform="rotate(-20 60 58)"
        />
      </svg>
      <svg className="login-hex login-hex-astro" viewBox="0 0 120 120">
        <path
          d="M60 8 L104 34 V86 L60 112 L16 86 V34 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="60"
          cy="52"
          r="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M44 70c4 12 28 12 32 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="54" cy="50" r="2" fill="currentColor" />
        <circle cx="66" cy="50" r="2" fill="currentColor" />
      </svg>
      <svg className="login-hex login-hex-flag" viewBox="0 0 120 120">
        <path
          d="M60 8 L104 34 V86 L60 112 L16 86 V34 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M42 78c8-10 28-10 36 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M52 78 V42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M52 42h24l-6 8 6 8H52z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initialState);
  const demoHint = useMemo(() => DEMO_ACCOUNTS[0], []);

  return (
    <div className="login-shell">
      <div className="login-card">
        <aside className="login-brand">
          <div>
            <h1 className="login-brand-title">Welcome</h1>
            <p className="login-brand-copy">
              to Funwave Admin — manage your platform with role-based access for
              Admin, Manager, HR, Manage, and Worker roles.
            </p>
          </div>
          <HexIcons />
        </aside>

        <section className="login-panel">
          <div className="login-panel-top">
            <div className="login-logo-row">
              <span className="login-logo-mark" aria-hidden="true">
                F
              </span>
              <div>
                <p className="login-logo-name">
                  fun<span>wave</span>
                </p>
                <p className="login-logo-sub">admin panel</p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <div className="login-info" role="note">
            <span className="login-info-icon" aria-hidden="true">
              i
            </span>
            <div>
              <p>
                Demo — Email: <strong>{demoHint.email}</strong>
              </p>
              <p>
                Password: <strong>{demoHint.password}</strong> · Role:{" "}
                <strong>{demoHint.role}</strong>
              </p>
              <p className="login-info-more">
                Also try manager@gmail.com, HR@gmail.com, manage@funwave.com, or
                worker@funwave.com
              </p>
            </div>
          </div>

          <form action={action} className="login-form">
            <div className="login-field">
              <label htmlFor="role">
                <span className="req">*</span> Role
              </label>
              <select id="role" name="role" defaultValue="admin" required>
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABELS[role] ?? role}
                  </option>
                ))}
              </select>
              {state?.errors?.role && (
                <p className="login-error">{state.errors.role[0]}</p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="email">
                <span className="req">*</span> Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="admin@funwave.com"
                required
              />
              {state?.errors?.email && (
                <p className="login-error">{state.errors.email[0]}</p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="password">
                <span className="req">*</span> Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                required
              />
              {state?.errors?.password && (
                <p className="login-error">{state.errors.password[0]}</p>
              )}
            </div>

            {state?.message && (
              <p className="login-error login-error-banner" role="alert">
                {state.message}
              </p>
            )}

            <div className="login-actions">
              <button type="submit" className="login-submit" disabled={pending}>
                {pending ? "Signing in…" : "Login"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
