import { motion } from 'framer-motion';
import myphoto from '../assets/myphoto.png';
const stats = [
  { label: 'Years Learning', value: '1+' },
  { label: 'Projects Built', value: '15+' },
  { label: 'Technologies', value: '6+' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-heading"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12 items-center mt-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full aspect-square max-w-sm mx-auto rounded-2xl bg-surface border border-white/10 flex items-center justify-center overflow-hidden"
        >
          <img src={myphoto} alt="Saurav Khanal" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted leading-relaxed">
            I'm a self-taught developer who loves turning ideas into real, working websites. What excites me most is problem-solving — figuring out how to make a website not just look good, but actually function smoothly and feel great to use. Whether it's fixing a tricky bug, improving performance, or adding a small animation that makes an interface feel alive, I genuinely enjoy the process of making things better, one detail at a time.
          </p>
          <p className="text-muted leading-relaxed mt-4">
            My coding journey started in 11th grade, where I began with C programming along with HTML and CSS. By 12th grade, I moved into JavaScript and started exploring it more deeply, which eventually led me to React. Since then, I've been building real projects to sharpen my skills, and I'm currently learning Node.js and Express to strengthen my backend development. I'm not actively job-hunting right now — I'm focused purely on learning and building — but as I grow and pick up more skills, I plan to keep updating this portfolio to reflect where I am.
          </p>

          <div className="grid grid-cols-3 gap-4 mt-8">
            {stats.map((s) => (
              <div
                key={s.label}
                className="text-center bg-surface border border-white/10 rounded-xl py-4"
              >
                <p className="text-2xl font-bold text-accent">{s.value}</p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
