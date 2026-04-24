'use client';

import { useState, useRef } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

type SampleKey = 'hot' | 'support' | 'noise' | 'urgent';

const SAMPLES: Record<SampleKey, string> = {
  hot: `Hi team, saw your case study on agency onboarding automation. We're a 20-person marketing agency drowning in manual work — probably spending 30+ hrs/week on stuff that should be automated. Budget ~$15k. Can we hop on a call next week?

— Sarah, Head of Operations, Brightpath Agency`,
  support: `Hey — workflow I built with you last month stopped running this morning. The Airtable → Slack step is throwing a 429 error. Not urgent but want to get it fixed before Monday.

Thanks,
Mike`,
  noise: `GUARANTEED 10X YOUR SEO RANKINGS IN 30 DAYS!!!

Our proven system has helped 1000s of businesses dominate Google. Reply YES for a free strategy call.

Best,
The SEO Masters Team`,
  urgent: `URGENT — our stripe webhook automation is misfiring and duplicating invoices. 14 customers affected in the last hour. Please call me ASAP.

Jordan, CEO, Refinery Co
(415) 555-0122`,
};

type Analysis = {
  cls: { label: string; badge: string; conf: number };
  priority: number;
  urgency: string;
  urgencyColor: string;
  route: string;
  person: string;
  draft: string;
  sla: string;
};

const ANALYSES: Record<SampleKey, Analysis> = {
  hot: {
    cls: { label: 'sales', badge: 'text-success bg-success/10 border-success/30', conf: 94 },
    priority: 92, urgency: 'medium', urgencyColor: 'text-warning',
    route: '#sales-qualified', person: 'Russell (you)',
    draft: `Hi Sarah — love Brightpath's work. Booked you a 30-min slot: [calendar link]. I'll come with a rough automation map based on your team size and budget. Talk soon.`,
    sla: '< 2 hours',
  },
  support: {
    cls: { label: 'support', badge: 'text-warning bg-warning/10 border-warning/30', conf: 97 },
    priority: 58, urgency: 'low', urgencyColor: 'text-success',
    route: '#client-support', person: 'Support desk',
    draft: `Hey Mike — on it. 429 usually means Airtable rate limit. I'll push a fix within the hour and send a summary when done.`,
    sla: '< 4 hours',
  },
  noise: {
    cls: { label: 'noise / cold', badge: 'text-fg-muted bg-white/[0.03] border-white/10', conf: 98 },
    priority: 3, urgency: 'none', urgencyColor: 'text-brand-purple',
    route: 'archive + unsubscribe', person: '—',
    draft: 'No reply generated. Auto-filtered from inbox.',
    sla: 'no action',
  },
  urgent: {
    cls: { label: 'urgent / incident', badge: 'text-danger bg-danger/10 border-danger/30', conf: 99 },
    priority: 100, urgency: 'critical', urgencyColor: 'text-warning',
    route: '#incidents + SMS', person: 'Russell (you) — SMS',
    draft: `Jordan — calling you in 2 min. Pausing the webhook now to stop duplicates while we debug. Will reverse duplicate charges on Stripe in parallel.`,
    sla: '< 15 minutes',
  },
};

function classifyFreeText(text: string): Analysis {
  const t = text.toLowerCase();
  if (/urgent|asap|emergency|critical|down|broken|not working/.test(t)) return ANALYSES.urgent;
  if (/bug|error|issue|problem|fix|help|stopped/.test(t)) return ANALYSES.support;
  if (/unsubscribe|guaranteed|!!!|click here|free trial/.test(t)) return ANALYSES.noise;
  return ANALYSES.hot;
}

export default function AIDemo() {
  const [text, setText] = useState(SAMPLES.hot);
  const [currentSample, setCurrentSample] = useState<SampleKey | null>('hot');
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState<React.ReactNode[]>([]);
  const [status, setStatus] = useState('awaiting input…');

  async function run() {
    if (!text.trim()) return;
    setRunning(true);
    setStatus('analyzing…');
    setLines([]);

    const a = currentSample ? ANALYSES[currentSample] : classifyFreeText(text);
    const add = (node: React.ReactNode, delay: number) =>
      new Promise<void>((resolve) => setTimeout(() => {
        setLines((prev) => [...prev, node]);
        resolve();
      }, delay));

    await add(
      <div className="font-mono text-[11px] text-fg-muted py-1.5">› Tokenizing input ({text.length} chars)…</div>, 200);
    await add(
      <div className="font-mono text-[11px] text-fg-muted py-1.5">› Calling classifier (Claude Sonnet)…</div>, 400);
    await add(
      <div className="font-mono text-[11px] text-fg-muted py-1.5">› Extracting entities + scoring…</div>, 400);

    await add(
      <div className="mt-3">
        <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">Classification</div>
        <div className="mt-1.5">
          <span className={`inline-block px-2.5 py-0.5 rounded-[20px] text-[11px] font-medium font-mono border ${a.cls.badge}`}>{a.cls.label}</span>
          <span className="ml-2.5 font-mono text-[11px] text-fg-muted">confidence {a.cls.conf}%</span>
        </div>
        <div className="bg-bg-base border border-border-subtle rounded mt-1 h-1.5 overflow-hidden">
          <div className="h-full bg-accent transition-[width] duration-800 ease-out" style={{ width: `${a.cls.conf}%` }} />
        </div>
      </div>, 500);

    await add(
      <div className="py-1"><span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">Priority score</span> <span className="text-accent font-mono text-xs ml-2">{a.priority} / 100</span></div>, 200);
    await add(
      <div className="py-1"><span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">Urgency</span> <span className={`${a.urgencyColor} font-mono text-xs ml-2`}>{a.urgency}</span></div>, 150);
    await add(
      <div className="py-1"><span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">SLA target</span> <span className="text-fg-primary font-mono text-xs ml-2">{a.sla}</span></div>, 150);
    await add(
      <div className="py-1"><span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">Route to</span> <span className="text-accent font-mono text-xs ml-2">{a.route}</span></div>, 150);
    await add(
      <div className="py-1"><span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em]">Owner</span> <span className="text-fg-primary font-mono text-xs ml-2">{a.person}</span></div>, 150);

    await add(
      <div className="mt-3.5 p-3.5 bg-bg-base border border-border-subtle rounded-lg">
        <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.08em] mb-2">Draft reply</div>
        <div className="text-fg-primary font-mono text-[11px] leading-[1.65] whitespace-pre-wrap">{a.draft}</div>
      </div>, 400);

    await add(
      <div className="mt-3 text-success font-mono text-[11px]">
        ✓ processed in {(0.4 + Math.random() * 0.5).toFixed(2)}s · cost ${(0.001 + Math.random() * 0.002).toFixed(4)}
      </div>, 300);

    setStatus('complete');
    setRunning(false);
  }

  return (
    <section id="demo" className="py-24 reveal relative z-10">
      <Container>
        <div className="flex flex-wrap justify-between items-end mb-12 gap-12">
          <div>
            <SectionLabel number="04">TRY IT YOURSELF</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[20ch]">
              Watch an <span className="text-accent">AI lead triage</span> run in real-time.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[38ch]">
            Paste any inbound email. Our AI scores it, classifies it, and routes it — just like it would in your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Panel title="input.email" tag="▸ try a sample">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SAMPLES) as SampleKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => { setText(SAMPLES[key]); setCurrentSample(key); }}
                  className="bg-bg-raised border border-border-default text-fg-secondary px-3 py-1.5 rounded-md font-mono text-[11px] cursor-pointer transition-all hover:border-accent hover:text-accent"
                >
                  {key === 'hot' ? 'hot lead' : key === 'support' ? 'support' : key === 'noise' ? 'cold spam' : 'urgent'}
                </button>
              ))}
            </div>
            <textarea
              value={text}
              onChange={(e) => { setText(e.target.value); setCurrentSample(null); }}
              placeholder="Paste an email here, or tap a sample above."
              className="w-full bg-bg-base text-fg-primary border border-border-default rounded-[10px] p-4 font-mono text-xs leading-[1.6] resize-none min-h-[200px] outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,229,255,0.15)] transition-all"
            />
            <button
              onClick={run}
              disabled={running}
              className="bg-accent text-black border-none px-5 py-3 rounded-lg font-sans text-sm font-medium cursor-pointer inline-flex items-center gap-2 transition-all hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed mt-auto self-start"
            >
              {running ? 'Running…' : 'Run triage'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          </Panel>

          <Panel title="triage.output" tag={status}>
            <div className="font-mono text-xs leading-[1.7] min-h-[220px]">
              {lines.length === 0 ? (
                <div className="text-fg-muted font-mono text-xs py-10 px-5 text-center leading-[1.6]">
                  Run triage to see: classification · confidence · priority score · urgency · routing · draft reply
                </div>
              ) : lines.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </Panel>
        </div>
      </Container>
    </section>
  );
}

function Panel({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
  return (
    <div className="bg-bg-surface border border-border-default rounded-[14px] overflow-hidden flex flex-col">
      <div className="px-5 py-3.5 border-b border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted flex items-center justify-between">
        <span>{title}</span>
        <span className="text-accent">{tag}</span>
      </div>
      <div className="p-6 flex-1 flex flex-col gap-4">{children}</div>
    </div>
  );
}
