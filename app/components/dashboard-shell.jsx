import { logout } from "@/app/actions/auth";
import { ThemeToggle } from "@/app/components/theme-toggle";

export function DashboardShell({ name, email, role, title, description }) {
  return (
    <main className="dash-shell">
      <header className="dash-header">
        <div className="dash-brand">
          <span className="login-logo-mark" aria-hidden="true">
            F
          </span>
          <div>
            <p className="login-logo-name">
              fun<span>wave</span>
            </p>
            <p className="login-logo-sub">{role} workspace</p>
          </div>
        </div>
        <div className="dash-header-actions">
          <ThemeToggle />
          <form action={logout}>
            <button type="submit" className="dash-logout">
              Logout
            </button>
          </form>
        </div>
      </header>

      <section className="dash-content">
        <p className="dash-eyebrow">Signed in as {email}</p>
        <h1>{title}</h1>
        <p className="dash-copy">{description}</p>
        <p className="dash-welcome">Welcome back, {name}.</p>
      </section>
    </main>
  );
}
