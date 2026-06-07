import { experience } from "../data/profile";
import "./Section.css";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <h2 className="section__heading">
        <span className="section__number">02.</span> Experience
      </h2>

      <div className="section__body">
        <ol className="exp-list reveal-stagger">
          {experience.map((job) => (
            <li key={job.id} className="exp-item hover-lift">
              <div className="exp-item__period">
                <span className="exp-item__date">{job.period}</span>
              </div>

              <div className="exp-item__content">
                <h3 className="exp-item__title">
                  {job.role}
                  <span className="exp-item__at"> · </span>
                  <a
                    href="#"
                    className="exp-item__company"
                    onClick={(e) => e.preventDefault()}
                  >
                    {job.company}
                  </a>
                </h3>
                <p className="exp-item__location">{job.location}</p>
                <ul className="exp-item__desc">
                  {job.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
