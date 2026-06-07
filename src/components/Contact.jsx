import { profile, contactLinks } from "../data/profile";
import { SocialIcon } from "./SocialIcons";
import "./Section.css";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="section section--contact reveal">
      <h2 className="section__heading">
        <span className="section__number">04.</span> Contact
      </h2>

      <div className="section__body">
        <p className="contact__text">
          Open to full-time roles, freelance work, and collaborations. Reach out
          through any of the channels below — I'll get back to you as soon as I can.
        </p>

        <div className="contact__grid reveal-stagger">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`contact__card contact__card--${link.id} hover-lift`}
            >
              <span className="contact__card-icon">
                <SocialIcon name={link.id} size={24} />
              </span>
              <span className="contact__card-label">{link.label}</span>
              <span className="contact__card-handle">{link.handle}</span>
              <span className="contact__card-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="contact__phone">
          <SocialIcon name="phone" size={16} />
          {profile.phone}
        </a>
      </div>
    </section>
  );
}
