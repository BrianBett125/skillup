import { Link, NavLink } from "react-router-dom";
import { LuHome, LuLayers, LuDumbbell, LuUser } from "react-icons/lu";

export function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          SKILL<span>UP</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/program">Program</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/workouts">Workouts</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
        </nav>
        <Link to="/dashboard" className="btn-primary" style={{ padding: "10px 16px", fontSize: "13px" }}>
          START TRAINING
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="logo" style={{ fontSize: "19px", color: "var(--text)" }}>
            SKILL<span>UP</span>
          </div>
          <p style={{ fontSize: "13px", marginTop: "6px" }}>Train smarter. Play better.</p>
        </div>
        <p style={{ fontSize: "12px" }}>
          MVP · Payment &amp; email integrations prepared, not simulated.
        </p>
      </div>
    </footer>
  );
}

export function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <NavLink to="/" end>
        <LuHome size={18} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/program">
        <LuLayers size={18} />
        <span>Program</span>
      </NavLink>
      <NavLink to="/workouts">
        <LuDumbbell size={18} />
        <span>Train</span>
      </NavLink>
      <NavLink to="/profile">
        <LuUser size={18} />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}

export function Layout({ children }) { // eslint-disable-line react/prop-types
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <MobileNav />
    </>
  );
}
