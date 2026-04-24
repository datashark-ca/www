'use client';

import { useEffect, useRef, useState } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

export default function CaseStudies() {
  return (
    <section id="work" className="pt-24 pb-16 reveal relative z-10">
      <Container>
        <div className="flex flex-wrap justify-between items-end mb-16 gap-12">
          <div>
            <SectionLabel number="05">REAL RESULTS</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[22ch]">
              Three businesses. Three very <span className="text-accent">expensive problems.</span> Gone.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[36ch]">
            Names and specifics redacted where required. All metrics are real.
          </p>
        </div>
        <CaseScrubber />
        <CaseDashboard />
        <CaseTimeline />
      </Container>
    </section>
  );
}

function CaseHead({ tag, title, subtitle, kpis }: {
  tag: string; title: string; subtitle: string; kpis: { val: string; label: string }[];
}) {
  return (
    <div className="px-7 py-6 border-b border-border-subtle flex flex-wrap justify-between items-start gap-8 bg-bg-elevated">
      <div className="flex-1 min-w-[280px]">
        <div className="font-mono text-[10px] text-accent tracking-[0.12em] uppercase mb-2 flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent">
          {tag}
        </div>
        <h3 className="text-[22px] font-medium text-fg-primary leading-[1.3] mb-2">{title}</h3>
        <p className="text-sm text-fg-secondary">{subtitle}</p>
      </div>
      <div className="flex gap-6 flex-wrap">
        {kpis.map((k) => (
          <div key={k.label} className="flex flex-col gap-1">
            <div className="font-mono text-xl font-medium text-accent -tracking-wider">{k.val}</div>
            <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.1em]">{k.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseQuote({ text, cite }: { text: string; cite: string }) {
  return (
    <blockquote className="mt-6 py-5 px-6 bg-bg-elevated border-l-2 border-accent rounded-r-lg">
      <p className="text-base italic text-fg-primary leading-[1.5]">"{text}"</p>
      <cite className="block mt-2.5 font-mono text-[11px] text-fg-muted not-italic tracking-wider">{cite}</cite>
    </blockquote>
  );
}

/* ============ CASE 1: Before/After Scrubber ============ */
function CaseScrubber() {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const playedRef = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !playedRef.current) {
          playedRef.current = true;
          let start: number | null = null;
          function anim(t: number) {
            if (!start) start = t;
            const p = Math.min((t - start) / 1500, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setPos(eased * 50);
            if (p < 1) requestAnimationFrame(anim);
          }
          setTimeout(() => requestAnimationFrame(anim), 300);
        }
      });
    }, { threshold: 0.3 });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function move(e: MouseEvent | TouchEvent) {
      if (!draggingRef.current || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const x = ('touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX) - rect.left;
      setPos(Math.max(0, Math.min(100, (x / rect.width) * 100)));
    }
    function end() { draggingRef.current = false; }
    document.addEventListener('mousemove', move);
    document.addEventListener('touchmove', move);
    document.addEventListener('mouseup', end);
    document.addEventListener('touchend', end);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('touchmove', move);
      document.removeEventListener('mouseup', end);
      document.removeEventListener('touchend', end);
    };
  }, []);

  function startDrag(e: React.MouseEvent | React.TouchEvent) {
    draggingRef.current = true;
    e.preventDefault();
  }

  return (
    <div className="bg-bg-surface border border-border-default rounded-2xl overflow-hidden mb-6">
      <CaseHead
        tag="CASE 01 · 12-person marketing agency"
        title='"We got our Monday mornings back."'
        subtitle="Manual client reporting → automated dashboards + Slack digests."
        kpis={[
          { val: '-82%', label: 'ops time' },
          { val: '11 wks', label: 'payback' },
          { val: '$94k', label: 'yr 1 saved' },
        ]}
      />
      <div className="p-7">
        <div
          ref={wrapRef}
          className="relative w-full h-[420px] bg-bg-base border border-border-subtle rounded-xl overflow-hidden select-none cursor-ew-resize"
        >
          <div className="absolute inset-0 bg-bg-surface p-7 flex items-center justify-center">
            <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded text-danger border border-danger/30 bg-danger/10">
              BEFORE — 23 HRS/WK
            </span>
            <MessyDiagram />
          </div>
          <div
            className="absolute inset-0 p-7 flex items-center justify-center"
            style={{
              clipPath: `inset(0 0 0 ${pos}%)`,
              background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.04), transparent 60%), var(--bg-surface)',
            }}
          >
            <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded text-success border border-success/30 bg-success/10">
              AFTER — 4 HRS/WK
            </span>
            <CleanDiagram />
          </div>
          <div
            className="absolute top-0 h-full w-[2px] bg-accent shadow-[0_0_12px_rgba(0,229,255,0.35)] z-10"
            style={{ left: `${pos}%`, transform: 'translateX(-1px)' }}
          >
            <div
              onMouseDown={startDrag}
              onTouchStart={startDrag}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-accent text-black flex items-center justify-center cursor-ew-resize shadow-[0_0_0_4px_rgba(0,229,255,0.2),0_0_30px_rgba(0,229,255,0.35)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 3 12 9 6" />
                <polyline points="15 18 21 12 15 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <ScrubMetric label="Weekly ops time" before="23 hrs" after="4 hrs" />
          <ScrubMetric label="Report errors / mo" before="6" after="~0" />
          <ScrubMetric label="Client NPS delta" before="47" after="72" />
        </div>

        <CaseQuote
          text="I stopped dreading Mondays. That alone was worth it. The ROI was just the excuse I gave my partner."
          cite="— Operations lead · 12-person marketing agency · Toronto"
        />
      </div>
    </div>
  );
}

function MessyDiagram() {
  return (
    <div className="w-full max-w-[520px] flex flex-col justify-center">
      <Row>
        <Tag>GA4 dashboard</Tag>
        <Arrow />
        <Tag bad>Manual copy/paste</Tag>
      </Row>
      <Row>
        <Tag>Ads manager</Tag>
        <Arrow />
        <Tag bad>Spreadsheet v12 FINAL</Tag>
      </Row>
      <Row>
        <Tag>CRM export</Tag>
        <Arrow text="↘" />
        <Tag bad>Slack screenshots</Tag>
      </Row>
      <Row>
        <Tag bad>Weekly report — 3 hrs</Tag>
        <Arrow />
        <Tag bad>Email to 8 clients</Tag>
      </Row>
      <Row>
        <Tag bad>Errors: ~6 / month</Tag>
        <Tag bad>Late reports: 40%</Tag>
      </Row>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap justify-center items-center gap-1.5 my-1">{children}</div>;
}
function Tag({ children, bad }: { children: React.ReactNode; bad?: boolean }) {
  return (
    <div className={`inline-block px-3 py-2 rounded-md font-mono text-[11px] m-1 -rotate-1 ${
      bad ? 'text-danger border border-danger/50 bg-bg-raised' : 'text-fg-secondary border border-danger/30 bg-bg-raised'
    }`}>
      {children}
    </div>
  );
}
function Arrow({ text = '→' }: { text?: string }) {
  return <span className="text-danger font-mono text-sm">{text}</span>;
}

function CleanDiagram() {
  return (
    <div className="w-full max-w-[520px] flex flex-col justify-center items-center">
      <div className="flex items-center gap-3.5">
        <CleanNode>Data sources</CleanNode>
        <span className="text-success text-lg">→</span>
        <CleanNode>Unified hub</CleanNode>
        <span className="text-success text-lg">→</span>
        <CleanNode>Live dashboard</CleanNode>
      </div>
      <div className="mt-7 font-mono text-[11px] text-fg-secondary text-center leading-[1.7]">
        <div>✓ Reports auto-generated + delivered</div>
        <div>✓ Anomalies flagged in real-time</div>
        <div>✓ Zero manual entry</div>
      </div>
    </div>
  );
}
function CleanNode({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-bg-raised border border-success/40 rounded-lg px-5 py-3.5 font-mono text-xs text-fg-primary min-w-[120px] text-center">
      {children}
    </div>
  );
}

function ScrubMetric({ label, before, after }: { label: string; before: string; after: string }) {
  return (
    <div className="bg-bg-elevated border border-border-subtle rounded-[10px] p-4">
      <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.1em] mb-2">{label}</div>
      <div className="flex items-baseline gap-2 font-mono text-sm">
        <span className="text-danger line-through opacity-70">{before}</span>
        <span className="text-fg-muted">→</span>
        <span className="text-success font-medium text-base">{after}</span>
      </div>
    </div>
  );
}

/* ============ CASE 2: Animated Dashboard ============ */
function CaseDashboard() {
  const [tab, setTab] = useState<'conv' | 'time'>('conv');
  const lineRef = useRef<SVGPathElement | null>(null);
  const [statResp, setStatResp] = useState(0);
  const [statQual, setStatQual] = useState(0);
  const [statCrm, setStatCrm] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!wrapRef.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          // Animate line draw
          if (lineRef.current) {
            const len = lineRef.current.getTotalLength();
            lineRef.current.style.strokeDasharray = `${len}`;
            lineRef.current.style.strokeDashoffset = `${len}`;
            lineRef.current.style.transition = 'stroke-dashoffset 2s ease-out';
            requestAnimationFrame(() => {
              if (lineRef.current) lineRef.current.style.strokeDashoffset = '0';
            });
          }
          // Animate stat count-ups
          const targets = [{ t: 1.8, set: setStatResp }, { t: 71, set: setStatQual }, { t: 97, set: setStatCrm }];
          targets.forEach(({ t, set }) => {
            let start: number | null = null;
            function step(ts: number) {
              if (!start) start = ts;
              const p = Math.min((ts - start) / 1200, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              set(t * eased);
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          });
        }
      });
    }, { threshold: 0.4 });
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="bg-bg-surface border border-border-default rounded-2xl overflow-hidden mb-6">
      <CaseHead
        tag="CASE 02 · B2B SaaS · 45 employees"
        title='"From &#39;we&#39;ll get back to you&#39; to &lt;2 min response."'
        subtitle="AI-powered lead triage + SDR pre-qualification + CRM hygiene."
        kpis={[
          { val: '2.4×', label: 'lead → demo' },
          { val: '-94%', label: 'response time' },
          { val: '$312k', label: 'ARR unlocked' },
        ]}
      />
      <div className="p-7">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4">
          <div className="bg-bg-base border border-border-subtle rounded-xl p-6">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-border-subtle">
              <h4 className="font-mono text-[11px] text-fg-muted uppercase tracking-[0.1em]">LEAD → DEMO CONVERSION · LAST 12 WEEKS</h4>
              <div className="flex gap-0.5 bg-bg-raised rounded-md p-0.5">
                {(['conv', 'time'] as const).map((k) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className={`bg-transparent border-none px-3 py-1.5 rounded font-mono text-[11px] cursor-pointer transition-all ${
                      tab === k ? 'bg-accent text-black font-medium' : 'text-fg-muted'
                    }`}
                  >
                    {k === 'conv' ? 'conversion' : 'response'}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative h-[200px] mb-6">
              <svg viewBox="0 0 700 200" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
                  <line x1="0" y1="40" x2="700" y2="40" />
                  <line x1="0" y1="100" x2="700" y2="100" />
                  <line x1="0" y1="160" x2="700" y2="160" />
                </g>
                <path className="chart-line-before" fill="none" strokeWidth="2" strokeLinecap="round"
                  d="M 0 150 L 58 148 L 116 152 L 175 145 L 233 150 L 291 147" />
                <line x1="291" y1="20" x2="291" y2="180" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
                <text x="298" y="28" fill="var(--accent)" fontFamily="JetBrains Mono" fontSize="10">▲ deployed</text>
                <path className="chart-area-after" d="M 291 147 L 350 130 L 408 100 L 466 70 L 525 52 L 583 40 L 641 32 L 700 25 L 700 200 L 291 200 Z" />
                <path ref={lineRef} className="chart-line-after" fill="none" strokeWidth="2" strokeLinecap="round"
                  d="M 291 147 L 350 130 L 408 100 L 466 70 L 525 52 L 583 40 L 641 32 L 700 25" />
                <circle cx="700" cy="25" r="4" fill="var(--accent)" />
                <circle cx="700" cy="25" r="8" fill="var(--accent)" opacity="0.3">
                  <animate attributeName="r" from="4" to="12" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="0" y="195" fill="var(--text-muted)" fontFamily="JetBrains Mono" fontSize="10">W-12</text>
                <text x="280" y="195" fill="var(--text-muted)" fontFamily="JetBrains Mono" fontSize="10">W-6</text>
                <text x="665" y="195" fill="var(--text-muted)" fontFamily="JetBrains Mono" fontSize="10">NOW</text>
              </svg>
            </div>
            <div className="flex gap-6 font-mono text-[11px] text-fg-secondary">
              <div className="flex items-center gap-2"><span className="w-2.5 h-0.5" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,88,98,0.6) 0 4px, transparent 4px 8px)' }} /> manual era</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-0.5 bg-accent" /> automated era</div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <SideStat label="Avg response" value={statResp.toFixed(1) + 'm'} delta="▼ from 28m" />
            <SideStat label="Qualified rate" value={Math.round(statQual) + '%'} delta="▲ from 29%" />
            <SideStat label="CRM data quality" value={Math.round(statCrm) + '%'} delta="▲ from 54%" />
          </div>
        </div>

        <CaseQuote
          text="The AI doesn't replace our SDRs — it makes them look like they have superpowers. We closed a deal last week where first-response was under 90 seconds."
          cite="— VP Sales · B2B SaaS · 45 employees"
        />
      </div>
    </div>
  );
}

function SideStat({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="bg-bg-base border border-border-subtle rounded-xl p-5">
      <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.1em] mb-2 flex items-center gap-1.5 before:content-['›'] before:text-accent">{label}</div>
      <div className="font-mono text-2xl font-medium text-fg-primary -tracking-wider leading-none mb-2">{value}</div>
      <div className="font-mono text-xs text-success flex items-center gap-1">{delta}</div>
    </div>
  );
}

/* ============ CASE 3: Interactive Timeline ============ */
function CaseTimeline() {
  const items = [
    { t: 0,    time: '00:00 · TRIGGER',  title: 'Contract signed in HelloSign', desc: 'Webhook fires. Payload validated against deal stage in HubSpot.', stat: null as string | null },
    { t: 800,  time: '00:12 · DOC GEN',  title: 'SOW & MSA generated and filed', desc: 'Docs merged from template, signed PDFs saved to client folder in Drive.', stat: '3 docs · 0 errors' },
    { t: 1600, time: '00:47 · BILLING',  title: 'Stripe subscription + invoice scheduled', desc: 'Billing cadence set. First invoice scheduled 14 days out.', stat: null },
    { t: 2400, time: '01:34 · ACCESS',   title: 'Notion workspace + Slack channel provisioned', desc: 'Client added to workspace, private channel created, team auto-invited.', stat: '+4 tool accounts' },
    { t: 3200, time: '02:58 · COMMS',    title: 'Welcome email + kickoff call scheduled', desc: 'Personalized welcome sent. Kickoff booked within client prefs.', stat: null },
    { t: 4000, time: '04:12 · BRIEF',    title: 'AI-drafted discovery brief in project folder', desc: 'Pulled from intake form + public info. Ready for human review.', stat: '1,400 words · review flagged' },
    { t: 4800, time: '06:04 · DONE',     title: 'Client sees welcome. Team sees "ready" ping.', desc: "All systems green. Humans only touch anything if AI flagged something.", stat: '✓ complete' },
  ];

  const [reached, setReached] = useState<boolean[]>(() => items.map(() => false));
  const [progress, setProgress] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const autoPlayedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function play() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setReached(items.map(() => false));
    setProgress(0);
    items.forEach((item, idx) => {
      const tid = setTimeout(() => {
        setReached((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
        setProgress(((idx + 1) / items.length) * 100);
      }, item.t);
      timersRef.current.push(tid);
    });
  }

  useEffect(() => {
    if (!wrapRef.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !autoPlayedRef.current) {
          autoPlayedRef.current = true;
          setTimeout(play, 400);
        }
      });
    }, { threshold: 0.2 });
    io.observe(wrapRef.current);
    return () => {
      io.disconnect();
      timersRef.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-bg-surface border border-border-default rounded-2xl overflow-hidden">
      <CaseHead
        tag="CASE 03 · Boutique consultancy · 8 employees"
        title='"Contract signed → kickoff-ready in 6 minutes."'
        subtitle="End-to-end onboarding: contract → provisioning → comms → first deliverable."
        kpis={[
          { val: '4d → 6min', label: 'onboarding' },
          { val: '100%', label: 'doc accuracy' },
          { val: '$48k', label: 'yr 1 saved' },
        ]}
      />
      <div className="p-7">
        <div ref={wrapRef} className="bg-bg-base border border-border-subtle rounded-xl p-7">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-mono text-[11px] text-fg-muted uppercase tracking-[0.1em]">ONBOARDING SEQUENCE · REAL EXECUTION LOG</h4>
            <button
              onClick={play}
              className="bg-accent text-black border-none px-3.5 py-2 rounded-md font-mono text-[11px] font-medium cursor-pointer inline-flex items-center gap-1.5 transition-all hover:shadow-[0_0_16px_rgba(0,229,255,0.35)]"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20" /></svg>
              Replay
            </button>
          </div>
          <div className="relative pl-8">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-border-subtle" />
            <div
              className="absolute left-2 top-0 w-px bg-accent shadow-[0_0_8px_#00E5FF] transition-[height] duration-400 ease-out"
              style={{ height: `${progress}%` }}
            />
            {items.map((item, idx) => (
              <div key={idx} className={`relative pb-7 transition-opacity duration-400 ${reached[idx] ? 'opacity-100' : 'opacity-35'}`}>
                <div
                  className={`absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    reached[idx]
                      ? 'bg-accent border border-accent shadow-[0_0_0_4px_rgba(0,229,255,0.15),0_0_12px_rgba(0,229,255,0.35)]'
                      : 'bg-bg-base border border-border-strong'
                  }`}
                />
                <div className={`font-mono text-[10px] tracking-[0.08em] uppercase mb-1 ${reached[idx] ? 'text-accent' : 'text-fg-muted'}`}>{item.time}</div>
                <div className="text-sm font-medium text-fg-primary mb-1.5">{item.title}</div>
                <div className="text-[13px] text-fg-secondary leading-[1.5]">{item.desc}</div>
                {item.stat && (
                  <span className={`inline-block mt-2 px-2.5 py-0.5 rounded font-mono text-[11px] ${
                    item.stat.startsWith('✓') ? 'text-success bg-bg-elevated border border-success/30' : 'text-accent bg-bg-elevated border border-border-subtle'
                  }`}>
                    {item.stat}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        <CaseQuote
          text="Our clients literally comment on how impressed they are before we've even spoken. That's a real competitive edge."
          cite="— Founder · Boutique consultancy · Remote"
        />
      </div>
    </div>
  );
}
