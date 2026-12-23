import { skills } from "../data/profile";

const About = () => (
  <section id="about" className="bg-raised">
    <div className="section grid gap-14 md:grid-cols-2 md:gap-20">
      <div>
        <h2 className="section-title">About</h2>
        <div className="mt-8 max-w-prose space-y-5 text-lg leading-relaxed text-soft">
          <p>
            I&apos;m a full-stack developer with around two years of
            professional experience and a computer science degree from Air
            University, Islamabad. My strongest side is the frontend: I turn
            designs into responsive pages and reusable components, then test
            them across browsers and devices.
          </p>
          <p>
            I use AI coding tools such as Claude Code and Codex. I write the
            guidelines they follow and review their code before it goes in.
          </p>
          <p>
            On the backend, I&apos;m building up my skills in Next.js API routes
            and PostgreSQL. I live in Multan, Pakistan, and I&apos;m open to
            relocating.
          </p>
        </div>
      </div>

      <div>
        <h2 className="section-title">Skills</h2>
        <dl className="mt-8 space-y-6">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="text-lg font-bold">{group}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-soft">
                {items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
