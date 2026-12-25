import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <SectionHeading eyebrow="About" title="A bit about me" />

        <Reveal>
          <p className="text-muted leading-relaxed">
            I'm a self-taught developer who enjoys turning ideas into working
            websites. What I like most is problem-solving — making an
            interface feel smooth, fixing a tricky bug, or improving
            performance one detail at a time.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="text-muted leading-relaxed mt-4">
            I started with C, HTML, and CSS in 11th grade, moved into
            JavaScript in 12th, and from there into React. Right now I'm
            focused on the backend — learning Node.js, Express, and MongoDB —
            and I'm building projects to put that into practice.
          </p>
        </Reveal>

        {/* Fact row */}
        <Reveal delay={0.16}>
          <dl className="mt-8 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-accent2">
                Based in
              </dt>
              <dd className="mt-1 text-sm text-white">
                Sainamaina, Rupandehi, Nepal
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-accent2">
                Studying
              </dt>
              <dd className="mt-1 text-sm text-white">
                Class 12 — Management, Math & CS
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-accent2">
                Focus
              </dt>
              <dd className="mt-1 text-sm text-white">
                Full-stack, backend-leaning
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}