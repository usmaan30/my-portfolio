import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

const FORM_URL = "https://getform.io/f/ajjelyqa";

const ContactForm = () => {
  const [status, setStatus] = useState("idle");
  const confirmation = useRef(null);

  // The form disappears once it is sent, so move focus to what replaced it.
  useEffect(() => {
    if (status === "sent") confirmation.current.focus();
  }, [status]);

  const handleSubmit = async (event) => {
    // Send in the background: a normal submit would leave this site for the
    // form service's own thank-you page.
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    setStatus("sending");

    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div ref={confirmation} tabIndex={-1} className="focus:outline-none">
        <p className="text-2xl font-bold">Message sent</p>
        <p className="mt-3 text-lg leading-relaxed text-soft">
          Thanks for getting in touch. I&apos;ll reply to the email address you
          gave.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="button button-outline mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      action={FORM_URL}
      method="POST"
      onSubmit={handleSubmit}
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
      <button
        type="submit"
        disabled={status === "sending"}
        className="button button-primary disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="alert" className="leading-relaxed">
        {status === "failed" && (
          <>
            Your message may not have been sent. Please email me at{" "}
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>{" "}
            instead.
          </>
        )}
      </p>
    </form>
  );
};

export default ContactForm;
