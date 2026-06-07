import { profile, education, certifications } from "../data/profile";
import "./Section.css";

export default function About() {
  return (
    <section id="about" className="section reveal">
      <h2 className="section__heading">
        <span className="section__number">01.</span> About
      </h2>

      <div className="section__body about__body reveal-stagger">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}

        <div className="about__meta">
          <div className="about__meta-item">
            <span className="about__meta-label">Education</span>
            <span>
              {education.degree} — {education.institution} ({education.period})
            </span>
          </div>
          {certifications.map((cert) => (
            <div key={cert.name} className="about__meta-item">
              <span className="about__meta-label">Certification</span>
              <span>{cert.name}</span>
            </div>
          ))}
          <div className="about__meta-item">
            <span className="about__meta-label">Location</span>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
