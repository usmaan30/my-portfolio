import { FiDownload } from "react-icons/fi";
import { profile } from "../data/profile";
import SocialLinks from "./SocialLinks";

const Home = () => (
  <section
    id="home"
    className="mx-auto flex w-full max-w-6xl flex-col-reverse gap-10 px-5 pb-16 pt-14 sm:px-8 md:flex-row md:items-center md:justify-between md:pb-20 md:pt-24"
  >
    <div>
      <h1 className="signature -ml-1 w-fit pr-4 font-signature text-[clamp(4.25rem,14vw,10.5rem)] leading-[1.05]">
        {profile.name}
      </h1>
      <p className="mt-6 max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
        Full-stack developer building web apps with React, Vue and Tailwind CSS.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a href="#portfolio" className="button button-primary">
          See my work
        </a>
        <a href={profile.resume} download className="button button-outline">
          <FiDownload size={18} aria-hidden="true" />
          Download resume
        </a>
        <div className="sm:ml-2">
          <SocialLinks />
        </div>
      </div>
    </div>

    {profile.photo && (
      <img
        src={profile.photo}
        alt={profile.name}
        className="aspect-[4/5] w-40 shrink-0 rounded-2xl object-cover md:w-64 lg:w-72"
      />
    )}
  </section>
);

export default Home;
