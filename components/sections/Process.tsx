import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

const PHASES = [
  {
    num: '01',
    duration: 'WEEK 1 · AUDIT',
    title: 'We map your pain.',
    desc: 'Ruthless look at where time leaks and value gets stuck.',
    items: ['Stack + tool inventory', 'Workflow shadowing', 'ROI forecast & priority list'],
  },
  {
    num: '02',
    duration: 'WEEK 2-3 · BUILD',
    title: 'We build the system.',
    desc: 'You review. We iterate. Nothing goes live without your sign-off.',
    items: ['Rapid prototyping', 'Staged rollout w/ kill switches', 'Documentation as we go'],
  },
  {
    num: '03',
    duration: 'ONGOING · HAND OFF',
    title: 'You own the code.',
    desc: 'We stay on call. No lock-in. No managed-service hostage situation.',
    items: ['Full access + credentials', 'Loom walkthroughs for your team', 'Optional tune-up retainer'],
  },
];

export default function Process() {
  return (
    <section className="py-24 reveal relative z-10">
      <Container>
        <div className="mb-16">
          <SectionLabel number="06">HOW IT WORKS</SectionLabel>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[20ch]">
            Three weeks. Three phases. <span className="text-accent">No surprises.</span>
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="hidden md:block absolute top-[62px] left-[10%] right-[10%] h-px z-0"
            style={{ background: 'linear-gradient(90deg, rgba(0,229,255,0.15), rgba(0,229,255,1), rgba(0,229,255,0.15))' }} />
          {PHASES.map((p) => (
            <div
              key={p.num}
              className="relative z-10 bg-bg-surface border border-border-default rounded-[14px] p-7 transition-all duration-300 hover:border-border-strong hover:-translate-y-0.5"
            >
              <div className="font-mono text-[40px] font-medium text-accent leading-none mb-4">{p.num}</div>
              <span className="inline-block px-2.5 py-0.5 bg-bg-elevated border border-border-subtle rounded font-mono text-[10px] text-fg-muted uppercase tracking-wider mb-4">
                {p.duration}
              </span>
              <h3 className="text-lg font-medium mb-2.5">{p.title}</h3>
              <p className="text-sm text-fg-secondary mb-4">{p.desc}</p>
              <ul className="list-none">
                {p.items.map((it, i) => (
                  <li
                    key={it}
                    className={`font-mono text-xs text-fg-secondary py-1.5 flex items-center gap-2 before:content-['›'] before:text-accent ${
                      i > 0 ? 'border-t border-border-subtle' : ''
                    }`}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
