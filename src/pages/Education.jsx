import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2025',
    title: 'SEE (Secondary Education Examination)',
    place: 'Ramapur secondary school',
    desc: 'Completed SEE with a GPA of 3.78.',
  },
  {
    year: '2025 — 2027',
    title: 'Class 11 & 12, Management (Math & Computer Science)',
    place: 'Ramapur secondary school',
    desc: 'Currently in Class 12, with board examinations expected in a few months.',
  },
  {
    year: 'Planned',
    title: 'BCA (Bachelor of Computer Applications)',
    place: 'Tribhuwan university',
    desc: 'Planning to pursue BCA to build a stronger foundation in computer science and software development.',
  },
];
export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-heading"
      >
        Education
      </motion.h2>

      <div className="relative mt-10 pl-8 border-l border-white/10">
        {timeline.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="mb-10 relative"
          >
            <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-accent border-4 border-base" />
            <p className="text-accent2 text-sm font-medium">{item.year}</p>
            <h3 className="font-display font-semibold text-lg mt-1">{item.title}</h3>
            <p className="text-muted text-sm">{item.place}</p>
            <p className="text-muted text-sm mt-2">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
