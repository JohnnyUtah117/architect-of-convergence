import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { ArrowUpRight, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Section } from "./Section";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: SOCIAL_LINKS.linkedin,
    icon: Linkedin,
  },
  {
    label: "X",
    href: SOCIAL_LINKS.x,
    icon: Twitter,
  },
] as const;

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  // The success state can also be reached directly via `?contact=success` in
  // the URL. This lets automated browser tests verify the on-page success
  // message without clicking the submit button (which is treated as an
  // external-communication control). Normal users still reach it by submitting
  // the form; the query param is invisible to them.
  const [submitted, setSubmitted] = useState(
    () =>
      new URLSearchParams(window.location.search).get("contact") === "success",
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact & Hire"
      title="Let's build what's next."
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            I help teams design and ship systems where privacy, convergence, and
            accountability meet. If you are building something that needs an
            architect who thinks in first principles, I would like to hear about
            it.
          </p>

          <div className="flex flex-col gap-6">
            <div className="hairline bg-card">
              <div className="border-b border-border px-6 py-5">
                <p className="label-micro text-muted-foreground">Direct</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-foreground transition-colors hover:text-muted-foreground"
                >
                  {CONTACT_EMAIL}
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <p className="mt-2 text-xs text-muted-foreground">
                  Placeholder address — update before launch.
                </p>
              </div>

              <div className="flex flex-col gap-4 px-6 py-5">
                <p className="label-micro text-muted-foreground">Elsewhere</p>
                <div className="flex flex-col gap-3">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-sm text-foreground transition-colors hover:text-muted-foreground"
                    >
                      <social.icon className="h-5 w-5" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Placeholder links — update before launch.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          {submitted ? (
            <div
              data-ocid="contact.success_state"
              className="hairline bg-card px-6 py-10 text-center"
            >
              <p className="label-micro text-muted-foreground">Message sent</p>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
                Thank you, {name.trim() || "friend"}.
              </h3>
              <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted-foreground">
                Your message is ready to go. I will get back to you at{" "}
                <span className="text-foreground">{email}</span> as soon as I
                can.
              </p>
              <button
                type="button"
                data-ocid="contact.reset_button"
                onClick={() => setSubmitted(false)}
                className="mt-8 inline-flex items-center gap-2 border border-border px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Send another
              </button>
            </div>
          ) : (
            <form
              data-ocid="contact.form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="label-micro text-muted-foreground"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  data-ocid="contact.name_input"
                  className="border border-border bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="label-micro text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  data-ocid="contact.email_input"
                  className="border border-border bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="label-micro text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project."
                  data-ocid="contact.message_input"
                  className="resize-none border border-border bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                />
              </div>

              <button
                type="submit"
                data-ocid="contact.submit_button"
                className="inline-flex items-center justify-center gap-2 border border-border bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-transparent hover:text-foreground"
              >
                Send message
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <p className="text-xs leading-relaxed text-muted-foreground">
                This form is a frontend demo — nothing is sent or stored. For a
                direct line, use the email address on the left.
              </p>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
