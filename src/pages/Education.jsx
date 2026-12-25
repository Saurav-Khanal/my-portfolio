import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

const timeline = [
  {
    year: '2025',
    title: 'SEE (Secondary Education Examination)',
    place: 'Ramapur Secondary School',
    desc: 'Completed SEE with a GPA of 3.78.',
  },
  {
    year: '2025 — 2027',
    title: 'Class 11 & 12 — Management (Math & Computer Science)',
    place: 'Ramapur Secondary School',
    desc: 'Currently in Class 12, with board examinations expected in a few months.',
  },
  {
    year: 'Planned',
    title: 'BCA (Bachelor of Computer Applications)',
    place: 'Tribhuvan University',
    desc: 'Planning to pursue BCA to build a stronger foundation in computer science and software development.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 max-w-4xl mx-auto">
      <SectionHeading eyebrow="Education" title="Where I've studied" />

      <ol className="relative pl-8 border-l border-border">
        {timeline.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.08} className="mb-10 last:mb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-accent2 ring-2 ring-base"
            />
            <p className="font-mono text-xs uppercase tracking-wider text-accent2">
              {item.year}
            </p>
            <h3 className="font-display font-semibold text-lg mt-1 text-white">
              {item.title}
            </h3>
            <p className="text-sm text-muted">{item.place}</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">{item.desc}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}