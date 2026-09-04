import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      {/* background glow blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-accent/30 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent2/20 rounded-full blur-3xl animate-glow" />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-accent2 font-medium tracking-widest uppercase text-sm mb-4"
        >
          Welcome to my portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Hi, I'm <span className="text-accent">Saurav Khanal</span>
          <br />
          Web developer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-muted max-w-xl mx-auto text-lg"
        >
          I build clean, fast, and responsive web applications — turning ideas into
          real products, one line of code at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-5"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-accent text-base font-semibold hover:bg-accent/90 transition-colors"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/20 hover:border-accent2 hover:text-accent2 transition-colors"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex items-center justify-center gap-6 text-2xl text-muted"
        >
          <a href="https://github.com/Saurav-Khanal" target="_blank" rel="noreferrer" className="hover:text-accent2 transition-colors">
  <FiGithub />
</a>
<a href="https://www.linkedin.com/in/saurav-khanal-22156537a/" target="_blank" rel="noreferrer" className="hover:text-accent2 transition-colors">
  <FiLinkedin />
</a>
<a href="mailto:khanalsaurav29@gmail.com" className="hover:text-accent2 transition-colors">
  <FiMail />
</a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl text-muted hover:text-accent2"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
