import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { profile } from "../data/profile";
import useActiveSection from "../hooks/useActiveSection";
import SocialLinks from "./SocialLinks";

const sections = ["home", "portfolio", "about", "experience", "contact"];

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sections);

  // While the phone menu is open, hold the page still and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => setOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-20 bg-ink">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          aria-label={`${profile.name}, back to top`}
          onClick={() => setOpen(false)}
          className="text-xl font-bold tracking-tight transition-colors duration-200 hover:text-accent"
        >
          {profile.name}
        </a>

        <ul className="hidden gap-8 md:flex">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`border-b-2 py-1 font-medium capitalize transition-colors duration-200 ${
                  active === id
                    ? "border-accent text-white"
                    : "border-transparent text-soft hover:text-white"
                }`}
              >
                {id}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="phone-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-3 p-3 md:hidden"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </nav>

      {open && (
        <div
          id="phone-menu"
          className="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-ink px-5 pt-6 md:hidden"
        >
          <ul>
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-4 text-3xl font-semibold capitalize ${
                    active === id ? "text-accent" : "text-white"
                  }`}
                >
                  {id}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
