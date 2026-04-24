'use client';

import { useState } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

const FAQS = [
  {
    q: 'How much does this cost?',
    a: "Projects range from $5k for a single workflow to $40k+ for full operational buildouts. Most clients land in the $12–18k range for a 3-week engagement. No retainers required. You'll get a flat, all-in quote after the audit — no surprises, no hourly billing games.",
  },
  {
    q: 'How long until I see ROI?',
    a: "Most clients hit payback in 8–14 weeks. The ROI calculator on this page uses our actual client data, not theoretical numbers. We'll show you the exact math, your math, before you commit.",
  },
  {
    q: 'What if it breaks?',
    a: `Everything we build is monitored — you'll get alerts before you notice issues. We fix breaks at no cost for 60 days post-launch. After that, bring us in per-issue or keep us on a tune-up retainer. No "you broke it, you bought it."`,
  },
  {
    q: 'Who owns the code — me or you?',
    a: `You own everything. All code, all credentials, all documentation. No lock-in, no "managed service" hostage situation. If you want to fire us tomorrow, you can keep running the systems we built without us.`,
  },
  {
    q: 'Do I need technical staff to maintain this?',
    a: "No. We document everything so a non-technical team member can operate day-to-day. If something needs rebuilding, that's when you call us — but most months, you won't need to.",
  },
  {
    q: 'What if my workflow changes?',
    a: "That's normal — businesses evolve. We build modularly so changes are cheap. Most tune-ups take 1–3 hours. Your system shouldn't break because you decided to add a new step.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-24 reveal relative z-10">
      <Container>
        <div className="mb-12">
          <SectionLabel number="08">THINGS PEOPLE ASK</SectionLabel>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[20ch]">
            The objections you're <span className="text-accent">having right now.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-2 max-w-[900px]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`bg-bg-surface border rounded-xl overflow-hidden transition-colors duration-300 ${
                  isOpen ? 'border-accent' : 'border-border-default'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full px-6 py-5 cursor-pointer flex justify-between items-center text-base font-medium text-fg-primary transition-colors hover:bg-bg-elevated bg-transparent border-none text-left"
                >
                  <span>{f.q}</span>
                  <span className={`font-mono text-base text-accent transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div
                  className="overflow-hidden transition-[max-height] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ maxHeight: isOpen ? 300 : 0 }}
                >
                  <div className="px-6 pb-5 pt-4 border-t border-border-subtle text-fg-secondary text-sm leading-[1.6]">
                    {f.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
