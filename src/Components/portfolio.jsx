import PropTypes from "prop-types";
import { featuredProjects, moreProjects } from "../data/profile";
import Reveal from "./Reveal";

const projectType = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  tech: PropTypes.string.isRequired,
  image: PropTypes.string,
  live: PropTypes.string,
  code: PropTypes.string,
  codeLabel: PropTypes.string,
};

const ProjectLinks = ({ title, live, code, codeLabel = "View code" }) => {
  if (!live && !code) return null;

  return (
    <div className="mt-4 flex gap-6">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit site: ${title}`}
          className="text-link"
        >
          Visit site
        </a>
      )}
      {code && (
        <a
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${codeLabel}: ${title}`}
          className="text-link"
        >
          {codeLabel}
        </a>
      )}
    </div>
  );
};

ProjectLinks.propTypes = {
  title: projectType.title,
  live: projectType.live,
  code: projectType.code,
  codeLabel: projectType.codeLabel,
};

const frame = "block aspect-[12/7] overflow-hidden rounded-lg ring-1 ring-line";
const picture = "h-full w-full object-cover object-top";

const FeaturedProject = ({ project, imageRight }) => {
  const { title, description, tech, image, live } = project;

  return (
    <article
      className={
        image ? "grid items-center gap-8 md:grid-cols-5 md:gap-12" : "max-w-3xl"
      }
    >
      {image && (
        <Reveal
          className={`md:col-span-3 ${imageRight ? "md:order-last" : ""}`}
        >
          {live ? (
            // The text link below goes to the same place, so this one is hidden
            // from keyboards and screen readers to avoid a duplicate.
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className={`${frame} transition-shadow duration-200 hover:ring-2 hover:ring-accent`}
            >
              <img src={image} alt="" className={picture} />
            </a>
          ) : (
            <div className={frame}>
              <img
                src={image}
                alt={`Screenshot of ${title}`}
                className={picture}
              />
            </div>
          )}
        </Reveal>
      )}
      <div className="md:col-span-2">
        <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-soft">{description}</p>
        <p className="mt-4 font-medium">Built with {tech}</p>
        <ProjectLinks {...project} />
      </div>
    </article>
  );
};

FeaturedProject.propTypes = {
  project: PropTypes.shape(projectType).isRequired,
  imageRight: PropTypes.bool.isRequired,
};

const Portfolio = () => (
  <section id="portfolio" className="section !pt-10">
    <h2 className="section-title">Portfolio</h2>

    <div className="mt-10 space-y-16 md:space-y-20">
      {featuredProjects.map((project, index) => (
        <FeaturedProject
          key={project.title}
          project={project}
          imageRight={index % 2 === 1}
        />
      ))}
    </div>

    <div className="mt-16 grid gap-x-10 gap-y-12 border-t border-line pt-12 md:mt-20 md:grid-cols-2">
      {moreProjects.map((project) => (
        <article key={project.title}>
          <h3 className="text-xl font-bold">{project.title}</h3>
          <p className="mt-2 leading-relaxed text-soft">
            {project.description}
          </p>
          <p className="mt-3 text-sm font-medium">Built with {project.tech}</p>
          <ProjectLinks {...project} />
        </article>
      ))}
    </div>
  </section>
);

export default Portfolio;
