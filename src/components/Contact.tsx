import { FileDown, Github, Globe, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { type FormEvent, type ReactNode, useId, useState } from "react";
import { useCopy } from "../i18n/useCopy";
import { EXTERNAL_LINK_REL, OpensInNewTab } from "./OpensInNewTab";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { VisitorCount } from "./VisitorCount";

function RequiredMark() {
  const { ui } = useCopy();
  return (
    <>
      <span className="text-gold" aria-hidden="true">
        {" *"}
      </span>
      <span className="sr-only">{` (${ui.a11y.required})`}</span>
    </>
  );
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span>
      {children}
      <RequiredMark />
    </span>
  );
}

export function Contact() {
  const { ui, profile } = useCopy();
  const formHintId = useId();
  const formStatusId = useId();
  const [formStatus, setFormStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      event.preventDefault();
      setFormStatus(ui.a11y.formInvalid);
      form.reportValidity();
      return;
    }

    event.preventDefault();
    setFormStatus("");
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? ui.contact.defaultSubject);
    const message = String(data.get("message") ?? "");
    const body = encodeURIComponent(`${ui.contact.from}: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  function clearInvalid(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    event.currentTarget.removeAttribute("aria-invalid");
    if (formStatus) setFormStatus("");
  }

  function markInvalid(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    event.currentTarget.setAttribute("aria-invalid", "true");
    setFormStatus(ui.a11y.formInvalid);
  }

  const fieldIds = {
    name: `${formHintId}-name`,
    email: `${formHintId}-email`,
    subject: `${formHintId}-subject`,
    message: `${formHintId}-message`,
  };

  return (
    <section id="contact" className="px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker={ui.contact.kicker}
            title={ui.contact.title}
            highlight={ui.contact.highlight}
          />
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="flex flex-col gap-4 lg:col-span-5 lg:h-full lg:min-w-0">
            <div className="rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5">
              <p className="text-sm leading-7 text-muted">{ui.contact.intro}</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-gold" aria-hidden="true" />
                  {profile.location}
                </li>
                <li>
                  <a href={`tel:${profile.phone}`} className="flex items-center gap-3 hover:text-gold">
                    <Phone size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    {profile.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-gold">
                    <Mail size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel={EXTERNAL_LINK_REL}
                    className="flex items-center gap-3 hover:text-gold"
                  >
                    <Github size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    GitHub
                    <OpensInNewTab />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel={EXTERNAL_LINK_REL}
                    className="flex items-center gap-3 hover:text-gold"
                  >
                    <Linkedin size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    LinkedIn
                    <OpensInNewTab />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.blog}
                    target="_blank"
                    rel={EXTERNAL_LINK_REL}
                    className="flex items-center gap-3 hover:text-gold"
                  >
                    <Globe size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    Blog
                    <OpensInNewTab />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.cv}
                    download={profile.cvFileName}
                    className="flex items-center gap-3 hover:text-gold"
                  >
                    <FileDown size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    {ui.downloadCv}
                  </a>
                </li>
              </ul>
            </div>
            <VisitorCount className="lg:flex-1" />
          </Reveal>
          <Reveal delay={80} className="flex flex-col lg:col-span-7 lg:h-full lg:min-w-0">
            <form
              onSubmit={onSubmit}
              noValidate
              aria-describedby={`${formHintId} ${formStatusId}`}
              className="flex h-full min-h-0 flex-col gap-3 rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5 lg:gap-3.5"
            >
              <p id={formHintId} className="text-xs leading-5 text-muted">
                {ui.contact.formHint}
              </p>
              <div
                id={formStatusId}
                role="status"
                aria-live="polite"
                className={`text-xs font-semibold text-gold ${formStatus ? "min-h-5" : "sr-only"}`}
              >
                {formStatus}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:gap-3.5">
                <label className="grid gap-2 text-sm font-semibold" htmlFor={fieldIds.name}>
                  <FieldLabel>{ui.contact.name}</FieldLabel>
                  <input
                    id={fieldIds.name}
                    name="name"
                    required
                    autoComplete="name"
                    className="site-input font-medium"
                    onInput={clearInvalid}
                    onInvalid={markInvalid}
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold" htmlFor={fieldIds.email}>
                  <FieldLabel>{ui.contact.email}</FieldLabel>
                  <input
                    id={fieldIds.email}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="site-input font-medium"
                    onInput={clearInvalid}
                    onInvalid={markInvalid}
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold" htmlFor={fieldIds.subject}>
                <FieldLabel>{ui.contact.subject}</FieldLabel>
                <input
                  id={fieldIds.subject}
                  name="subject"
                  required
                  className="site-input font-medium"
                  onInput={clearInvalid}
                  onInvalid={markInvalid}
                />
              </label>
              <label
                className="flex min-h-0 flex-1 flex-col gap-2 text-sm font-semibold"
                htmlFor={fieldIds.message}
              >
                <FieldLabel>{ui.contact.message}</FieldLabel>
                <textarea
                  id={fieldIds.message}
                  name="message"
                  required
                  rows={5}
                  className="site-input min-h-[6.5rem] w-full flex-1 resize-none font-medium"
                  onInput={clearInvalid}
                  onInvalid={markInvalid}
                />
              </label>
              <button
                type="submit"
                className="gold-btn w-full shrink-0 py-3 text-sm sm:w-auto sm:px-6"
              >
                {ui.contact.send}
                <Send size={15} aria-hidden="true" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}