import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { profile } from "../data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "Email", href: `mailto:${profile.email}`, Icon: HiOutlineMail },
];

const SocialLinks = () => (
  <ul className="-ml-3 flex">
    {links.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="block p-3 text-soft transition-colors duration-200 hover:text-accent"
        >
          <Icon size={26} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
