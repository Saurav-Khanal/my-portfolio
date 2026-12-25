import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import IconLink from '../components/IconLink';
import Reveal from '../components/Reveal';

export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 pt-28 pb-16 md:pt-32"
    >
      <div className="max-w-3xl mx-auto w-full">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent2">
            Student Developer · Nepal
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
            Saurav Khanal
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-4 font-display text-xl md:text-2xl font-semibold text-muted">
            Full-Stack Developer
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-6 text-muted leading-relaxed max-w-xl">
            I build practical web applications with React on the frontend and
            Node.js, Express, and MongoDB on the backend. Currently in Class
            12, learning by shipping real projects.
          </p>
        </Reveal>

        {/* Buttons */}
        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent2 text-base font-semibold hover:bg-accent2/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              View Projects
              <FiArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-white hover:border-accent2 hover:text-accent2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              Get in Touch
            </a>
            {/* D2d — Résumé button disabled until a file/URL is supplied */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Résumé coming soon"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-muted opacity-60 cursor-not-allowed"
            >
              <FiDownload className="w-4 h-4" />
              Résumé
            </button>
          </div>
        </Reveal>

        {/* Socials */}
        <Reveal delay={0.3}>
          <div className="mt-8 flex items-center gap-2 -ml-2">
            <IconLink
              href="https://github.com/Saurav-Khanal"
              label="GitHub profile"
            >
              <FiGithub className="w-4 h-4" />
            </IconLink>
            <IconLink
              href="https://www.linkedin.com/in/saurav-khanal-22156537a/"
              label="LinkedIn profile"
            >
              <FiLinkedin className="w-4 h-4" />
            </IconLink>
            <IconLink
              href="mailto:khanalsaurav29@gmail.com"
              label="Send email"
              external={false}
            >
              <FiMail className="w-4 h-4" />
            </IconLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}