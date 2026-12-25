import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

const groups = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    learning: false,
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
    learning: false,
  },
  {
    label: 'Database',
    items: ['MongoDB', 'Mongoose'],
    learning: false,
  },
  {
    label: 'Currently learning',
    items: ['TypeScript', 'SQL / PostgreSQL'],
    learning: true,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading eyebrow="Skills" title="What I work with" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
        {groups.map((g, i) => (
          <Reveal key={g.label} delay={(i % 2) * 0.06}>
            <div
              className={`h-full rounded-2xl p-6 ${
                g.learning
                  ? 'border border-dashed border-accent2/40 bg-surface'
                  : 'border border-border bg-surface'
              }`}
            >
              <p
                className={`font-mono text-xs uppercase tracking-[0.18em] ${
                  g.learning ? 'text-accent2' : 'text-muted'
                }`}
              >
                {g.label}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-2 text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}