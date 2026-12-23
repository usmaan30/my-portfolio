import { profile } from "../data/profile";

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

      <form
        action="https://getform.io/f/ajjelyqa"
        method="POST"
        className="space-y-5"
      >
        <label className="block font-medium">
          Your name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            className="field"
          />
        </label>
        <label className="block font-medium">
          Your email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="field"
          />
        </label>
        <label className="block font-medium">
          Message
          <textarea name="message" required rows="6" className="field" />
        </label>
        <button type="submit" className="button button-primary">
          Send message
        </button>
      </form>
    </div>
  </section>
);

export default Contact;
