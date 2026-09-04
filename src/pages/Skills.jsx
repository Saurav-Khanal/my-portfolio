import { motion } from 'framer-motion';

const skills = [
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
  { name: 'HTML & CSS', level: 90 },
  { name: 'Node.js', level: 70 },
  { name: 'Tailwind CSS', level: 50 },
  { name: 'Git & GitHub', level: 75 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-heading"
      >
        Skills
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 mt-8">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <div className="flex justify-between mb-2 text-sm">
              <span className="font-medium">{skill.name}</span>
              <span className="text-muted">{skill.level}%</span>
            </div>
            <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.05 }}
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
