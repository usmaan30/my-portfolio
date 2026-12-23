import { profile } from "../data/profile";
import ContactForm from "./ContactForm";

const Contact = () => (
  <section id="contact" className="bg-raised">
    <div className="section grid gap-12 md:grid-cols-2 md:gap-20">
      <div>
        <h2 className="section-title">Contact</h2>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-soft">
          Have a role or a project in mind? Send me a message here, or email me
          directly.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="text-link mt-4 inline-block break-all text-lg"
        >
          {profile.email}
        </a>
      </div>

      <ContactForm />
    </div>
  </section>
);

export default Contact;
