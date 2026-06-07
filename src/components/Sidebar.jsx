import { profile, navLinks, socialLinks } from "../data/profile";
import useActiveSection from "../hooks/useActiveSection";
import SplitText from "./SplitText";
import Typewriter from "./Typewriter";
import MagneticButton from "./MagneticButton";
import "./Sidebar.css";

export default function Sidebar() {
  const sectionIds = navLinks.map((l) => l.id);
  const activeSection = useActiveSection(sectionIds);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="sidebar reveal reveal--visible">
      <div className="sidebar__top">
        <a
          href="#"
          className="sidebar__brand"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <h1 className="sidebar__name">
            <SplitText text={profile.name} />
          </h1>
          <h2 className="sidebar__title slide-in" style={{ animationDelay: "0.5s" }}>
            {profile.title}
          </h2>
          <p className="sidebar__tagline slide-in" style={{ animationDelay: "0.7s" }}>
            <Typewriter text={profile.tagline} />
          </p>
        </a>

        <nav className="sidebar__nav slide-in" style={{ animationDelay: "0.9s" }} aria-label="Main navigation">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} className="nav-item-pop" style={{ animationDelay: `${1 + i * 0.1}s` }}>
                <MagneticButton
                  type="button"
                  className={activeSection === link.id ? "sidebar__link sidebar__link--active" : "sidebar__link"}
                  onClick={() => scrollTo(link.id)}
                  strength={0.25}
                >
                  <span className="sidebar__link-bar" />
                  {link.label}
                </MagneticButton>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="sidebar__social slide-in" style={{ animationDelay: "1.4s" }}>
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href} target={link.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
              <span className="sr-only">{link.label}</span>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
