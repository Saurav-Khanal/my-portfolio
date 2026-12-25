import { useState } from 'react';
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import IconLink from '../components/IconLink';
import Reveal from '../components/Reveal';

const FORM_ENDPOINT = 'https://formspree.io/f/mvkoqklp';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading eyebrow="Contact" title="Get in touch" />

      <div className="grid md:grid-cols-2 gap-10 md:gap-14">
        {/* Left — details */}
        <Reveal>
          <p className="text-muted leading-relaxed max-w-md">
            Have a project idea, a question, or just want to say hello? Send a
            message below or reach me directly — I'm open to collaboration and
            learning opportunities.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface text-accent2">
                <FiMail className="w-4 h-4" />
              </span>
              <a
                href="mailto:khanalsaurav29@gmail.com"
                className="text-sm text-muted hover:text-accent2 transition-colors"
              >
                khanalsaurav29@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface text-accent2">
                <FiPhone className="w-4 h-4" />
              </span>
              <a
                href="tel:+9779766275737"
                className="text-sm text-muted hover:text-accent2 transition-colors"
              >
                +977 9766275737
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface text-accent2">
                <FiMapPin className="w-4 h-4" />
              </span>
              <span className="text-sm text-muted">
                Sainamaina, Rupandehi, Nepal
              </span>
            </li>
          </ul>

          {/* Socials */}
          <div className="mt-8 flex items-center gap-2 -ml-2">
            <IconLink href="https://github.com/Saurav-Khanal" label="GitHub profile">
              <FiGithub className="w-4 h-4" />
            </IconLink>
            <IconLink
              href="https://www.linkedin.com/in/saurav-khanal-22156537a/"
              label="LinkedIn profile"
            >
              <FiLinkedin className="w-4 h-4" />
            </IconLink>
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your Name"
                required
                autoComplete="name"
                className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent2 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Your Email"
                required
                autoComplete="email"
                className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent2 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Your Message"
                rows={5}
                required
                className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent2 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-accent2 text-base font-semibold py-3 rounded-lg hover:bg-accent2/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {/* Status region — announced by screen readers */}
            <div aria-live="polite" role="status" className="min-h-[1.25rem]">
              {status === 'success' && (
                <p className="text-accent2 text-sm text-center">
                  Message sent successfully. I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}