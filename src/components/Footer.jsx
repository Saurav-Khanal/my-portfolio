import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import IconLink from './IconLink';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Saurav-Khanal',
    icon: <FiGithub className="w-4 h-4" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/saurav-khanal-22156537a/',
    icon: <FiLinkedin className="w-4 h-4" />,
  },
  {
    label: 'Email',
    href: 'mailto:khanalsaurav29@gmail.com',
    icon: <FiMail className="w-4 h-4" />,
    external: false,
  },
];

export default function Footer() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-border px-6">
      <div className="max-w-6xl mx-auto py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-display text-lg font-bold text-white">
              Saurav Khanal
            </p>
            <p className="mt-2 text-sm text-muted leading-relaxed max-w-xs">
              Student developer from Nepal, focused on full-stack development
              with React, Node.js, and Express.
            </p>
          </div>

          {/* Section nav */}
          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent2 mb-4">
              Sections
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-muted hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base rounded"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent2 mb-4">
              Find me
            </p>
            <div className="flex gap-2 -ml-2">
              {socials.map((s) => (
                <IconLink
                  key={s.label}
                  href={s.href}
                  label={s.label}
                  external={s.external ?? true}
                >
                  {s.icon}
                </IconLink>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Saurav Khanal. Built with React, Vite &
            Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted hover:text-accent2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base rounded px-2 py-1"
          >
            <FiArrowUp className="w-3.5 h-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}