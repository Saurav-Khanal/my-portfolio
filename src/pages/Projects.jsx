import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import passwordGenImg from '../assets/passwordgenerator.png';
import imageCompressorImg from '../assets/imagecompressor.png';
const projects = [
  {
    title: 'Password Generator',
    image:passwordGenImg,
    description: 'A simple tool to generate secure, random passwords with customizable length and character options.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    live: 'https://password-generator-sandy-eight-80.vercel.app/',
    code: 'https://github.com/Saurav-Khanal/Password-generator',
    
  },
  {
    title: 'Image Compressor',
    image:imageCompressorImg,
    description: 'A web app that compresses images to reduce file size while maintaining quality.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    live: 'https://image-compressor-seven-xi.vercel.app/',
    code: 'https://github.com/Saurav-Khanal/Image_compressor',
  },
  {
    title: 'Full-Stack Project (Coming Soon)',
    description: 'Currently working on a complete full-stack project using React, Node.js, and Express.',
    tags: ['React', 'Node.js', 'Express'],
    live: '#',
    code: '#',
  },
];
export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-heading"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="bg-surface border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-accent/50 transition-colors"
          >
            <div>
            <img src={p.image} alt={p.title} className="w-full aspect-video object-cover rounded-xl mb-5" />
              <h3 className="font-display font-semibold text-lg">{p.title}</h3>
              <p className="text-muted text-sm mt-2">{p.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded-full bg-white/5 text-accent2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-6 text-sm">
            <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-accent transition-colors">
                <FiExternalLink /> Live
              </a>
              <a href={p.code} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-accent transition-colors">
                <FiGithub /> Code
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
