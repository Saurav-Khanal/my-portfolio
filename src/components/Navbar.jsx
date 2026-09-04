import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    setOpen(false);
    setTimeout(() => {
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-base/90 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'}`}>
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-xl font-bold tracking-wide">
          Saurav<span className="text-accent">Khanal</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="relative text-sm text-muted hover:text-white transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:transition-all hover:after:w-full">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="md:hidden overflow-hidden bg-surface/95 backdrop-blur-md flex flex-col items-center gap-6 py-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => handleMobileLinkClick(e, link.href)} className="text-lg text-muted hover:text-white transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}