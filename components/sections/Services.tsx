'use client';

import { useState } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
        <path d="M8 6 L16 6 M8 18 L16 18 M6 8 L6 16 M18 8 L18 16" />
      </svg>
    ),
    title: 'Workflow automation',
    desc: 'Connect the tools you already pay for. Eliminate the handoffs that eat your week.',
    tag: 'TYPICAL SAVE: 15 HRS / WEEK',
    detail: (
      <>Common builds: <strong className="text-accent font-medium">CRM ↔ invoicing sync</strong>, <strong className="text-accent font-medium">form → multi-channel handoff</strong>, <strong className="text-accent font-medium">data enrichment pipelines</strong>, <strong className="text-accent font-medium">cross-team notification routing</strong>. Built on n8n / Make / Zapier depending on what your stack already uses.</>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7 L12 13 L21 7" />
      </svg>
    ),
    title: 'Email & lead engines',
    desc: 'Inbound triage, outbound sequences, re-engagement. Personalized at volume, never robotic.',
    tag: 'TYPICAL LIFT: 2.1× REPLY RATE',
    detail: (
      <>Includes <strong className="text-accent font-medium">AI-scored lead qualification</strong>, <strong className="text-accent font-medium">dynamic outbound sequences</strong> personalized per prospect, <strong className="text-accent font-medium">inbox triage</strong> that drafts replies in your voice, and <strong className="text-accent font-medium">re-engagement engines</strong> that find dead deals.</>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20 L3 10 L7 10 L7 20 Z" /><path d="M10 20 L10 4 L14 4 L14 20 Z" /><path d="M17 20 L17 13 L21 13 L21 20 Z" />
      </svg>
    ),
    title: 'Data & dashboards',
    desc: 'One source of truth across Stripe, CRM, Airtable, and the sheets your team actually uses.',
    tag: 'TYPICAL CUT: 6 HRS / WEEK REPORTING',
    detail: (
      <>Real-time dashboards that pull from <strong className="text-accent font-medium">Stripe, HubSpot, Airtable, Google Sheets, Notion</strong>. Automated weekly/monthly reports generated and delivered. Anomaly detection alerts when numbers move unexpectedly.</>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11 L12 14 L20 6" /><path d="M20 12 L20 19 A2 2 0 0 1 18 21 L5 21 A2 2 0 0 1 3 19 L3 6 A2 2 0 0 1 5 4 L16 4" />
      </svg>
    ),
    title: 'Onboarding automation',
    desc: 'New client signed? Docs sent, accounts provisioned, kickoff scheduled — before you open your laptop.',
    tag: 'TYPICAL CUT: 4 DAYS → 4 HOURS',
    detail: (
      <>Contract signed triggers: <strong className="text-accent font-medium">doc generation</strong>, <strong className="text-accent font-medium">payment setup</strong>, <strong className="text-accent font-medium">account provisioning</strong>, <strong className="text-accent font-medium">welcome sequence</strong>, <strong className="text-accent font-medium">kickoff call scheduled</strong>. All before the client refreshes their inbox.</>
    ),
  },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="services" className="py-32 reveal relative z-10">
      <Container>
        <div className="flex flex-wrap justify-between items-end mb-14 gap-12">
          <div>
            <SectionLabel number="02">WHAT WE SHIP</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[18ch]">
              Four things. Done <span className="text-accent">exceptionally well.</span>
            </h2>
          </div>
          <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[36ch]">
            We don't build chatbots. We build systems that run your business while you sleep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <button
                key={s.title}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`text-left bg-bg-surface border rounded-[14px] p-7 cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isOpen ? 'border-accent bg-bg-elevated' : 'border-border-default hover:border-border-strong hover:bg-bg-elevated hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-[10px] border flex items-center justify-center shrink-0 transition-all ${
                    isOpen ? 'bg-accent-dim border-accent' : 'bg-bg-elevated border-border-default'
                  }`}>
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">{s.title}</h3>
                    <p className="text-sm text-fg-secondary leading-[1.55]">{s.desc}</p>
                    <div className="font-mono text-[10px] text-accent uppercase tracking-[0.12em] mt-4 flex items-center gap-1.5">
                      <span className="text-fg-muted">//</span>
                      <span>{s.tag}</span>
                    </div>
                  </div>
                </div>
                <div
                  className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ maxHeight: isOpen ? 240 : 0, marginTop: isOpen ? 24 : 0 }}
                >
                  <div className="pt-6 border-t border-border-subtle font-mono text-xs text-fg-secondary leading-[1.7]">
                    {s.detail}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
