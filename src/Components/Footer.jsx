import { profile } from "../data/profile";
import SocialLinks from "./SocialLinks";

const Footer = () => (
  <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
    <p className="text-soft">
      © {new Date().getFullYear()} {profile.name}
    </p>
    <SocialLinks />
  </footer>
);

export default Footer;
