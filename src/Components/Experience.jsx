import { education, jobs } from "../data/profile";

const row = "grid gap-2 md:grid-cols-[14rem_1fr] md:gap-10";

const Experience = () => (
  <section id="experience" className="section">
    <h2 className="section-title">Experience</h2>
    <div className="mt-10 space-y-12">
      {jobs.map(({ role, place, dates, points }) => (
        <article key={place + dates} className={row}>
          <p className="text-soft md:pt-1">{dates}</p>
          <div>
            <h3 className="text-xl font-bold">{role}</h3>
            <p className="mt-1 font-medium">{place}</p>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-line">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>

    <h2 className="section-title mt-20">Education and certificates</h2>
    <div className="mt-10 space-y-8">
      {education.map(({ title, place, dates, link }) => (
        <article key={title} className={row}>
          <p className="text-soft md:pt-1">{dates}</p>
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-1 text-soft">{place}</p>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View certificate: ${title}`}
                className="text-link mt-2 inline-block"
              >
                View certificate
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
