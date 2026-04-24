'use client';

import { useEffect, useRef, useState } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';
import { PrimaryButton, GhostButton, ArrowIcon } from '../ui/Buttons';

type NodeState = 'idle' | 'active' | 'done';

const SEQUENCE = [
  { from: 1, to: 2, path: '#p1' },
  { from: 2, to: 3, path: '#p2' },
  { from: 3, to: 4, path: '#p3' },
  { from: 4, to: 5, path: '#p4' },
];

export default function Hero() {
  const [states, setStates] = useState<Record<number, NodeState>>({ 1: 'idle', 2: 'idle', 3: 'idle', 4: 'idle', 5: 'idle' });
  const [activePaths, setActivePaths] = useState<Record<string, boolean>>({});
  const [runNum, setRunNum] = useState(247);
  const [runTime, setRunTime] = useState('0.8s');
  const [runCost, setRunCost] = useState('$0.003');
  const pausedRef = useRef(false);
  const stepRef = useRef(0);
  const travelerRef = useRef<SVGCircleElement | null>(null);
  const motionRef = useRef<SVGAnimateMotionElement | null>(null);
  const mpathRef = useRef<SVGMPathElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function setNode(id: number, s: NodeState) {
      setStates((prev) => ({ ...prev, [id]: s }));
    }
    function setPath(id: string, on: boolean) {
      setActivePaths((prev) => ({ ...prev, [id]: on }));
    }
    function resetAll() {
      setStates({ 1: 'idle', 2: 'idle', 3: 'idle', 4: 'idle', 5: 'idle' });
      setActivePaths({});
    }

    function tick() {
      if (pausedRef.current) {
        timerRef.current = setTimeout(tick, 200);
        return;
      }
      if (stepRef.current === 0) resetAll();
      const s = SEQUENCE[stepRef.current];
      setNode(s.from, 'active');

      timerRef.current = setTimeout(() => {
        setNode(s.from, 'done');
        setPath(s.path, true);
        if (mpathRef.current && travelerRef.current && motionRef.current) {
          mpathRef.current.setAttribute('href', s.path);
          travelerRef.current.setAttribute('opacity', '1');
          try { (motionRef.current as any).beginElement(); } catch {}
        }

        timerRef.current = setTimeout(() => {
          if (travelerRef.current) travelerRef.current.setAttribute('opacity', '0');
          setNode(s.to, 'active');

          if (stepRef.current === SEQUENCE.length - 1) {
            timerRef.current = setTimeout(() => {
              setNode(s.to, 'done');
              setRunNum((n) => n + 1);
              setRunTime((0.6 + Math.random() * 0.7).toFixed(1) + 's');
              setRunCost('$' + (0.002 + Math.random() * 0.003).toFixed(3));
              stepRef.current = 0;
              timerRef.current = setTimeout(tick, 1800);
            }, 600);
          } else {
            stepRef.current += 1;
            timerRef.current = setTimeout(tick, 300);
          }
        }, 1200);
      }, 400);
    }

    timerRef.current = setTimeout(tick, 800);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <section className="pt-24 pb-20 relative z-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16 items-center">
          <div>
            <SectionLabel number="01">LIVE AUTOMATION RUNTIME</SectionLabel>
            <h1 className="text-[clamp(2.5rem,5.2vw,4.2rem)] leading-[1.05] tracking-tightest font-medium">
              Automation that pays for itself <span className="text-accent">before the invoice clears.</span>
            </h1>
            <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[52ch] mt-6">
              We build AI-powered workflows that reclaim 15+ hours a week from inbox triage, data entry, and client handoffs. Done-for-you. Owned by you.
            </p>
            <div className="flex gap-3 mt-9 items-center flex-wrap">
              <PrimaryButton href="#cta">
                Book a free audit
                <ArrowIcon />
              </PrimaryButton>
              <GhostButton href="#calculator">See the math →</GhostButton>
            </div>
            <div className="mt-6 font-mono text-xs text-fg-muted flex items-center gap-4 flex-wrap">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse-dot" />
              <span>avg. deploy: <span className="text-fg-secondary">14d</span></span>
              <span className="w-[3px] h-[3px] bg-fg-muted rounded-full" />
              <span>typical ROI: <span className="text-fg-secondary">4.2×</span></span>
              <span className="w-[3px] h-[3px] bg-fg-muted rounded-full" />
              <span>Toronto, CA</span>
            </div>
          </div>

          <div
            className="relative border border-border-default rounded-[14px] overflow-hidden bg-bg-surface"
            onMouseEnter={() => { pausedRef.current = true; }}
            onMouseLeave={() => { pausedRef.current = false; }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
              </div>
              <div>inbound_lead_triage.workflow</div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_#10D9A0]" />
                <span>live</span>
              </div>
            </div>
            <div
              className="relative aspect-[860/480] w-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px) 0 0 / 24px 24px, var(--bg-surface)',
              }}
            >
              <svg viewBox="0 0 860 480" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
                <path id="p1" className={`n8n-path ${activePaths['#p1'] ? 'active' : ''}`} d="M 190 120 L 280 120" />
                <path id="p2" className={`n8n-path ${activePaths['#p2'] ? 'active' : ''}`} d="M 430 120 L 560 120" />
                <path id="p3" className={`n8n-path ${activePaths['#p3'] ? 'active' : ''}`} d="M 710 120 L 770 120 L 770 360 L 710 360" />
                <path id="p4" className={`n8n-path ${activePaths['#p4'] ? 'active' : ''}`} d="M 560 360 L 430 360" />

                <N8nNode id={1} state={states[1]} x={50} y={85} label="Gmail inbox" tag="TRIGGER" icon="mail" hasInput={false} />
                <N8nNode id={2} state={states[2]} x={290} y={85} label="Claude AI" tag="CLASSIFY" icon="star" />
                <N8nNode id={3} state={states[3]} x={570} y={85} label="Slack" tag="NOTIFY" icon="chat" />
                <N8nNode id={4} state={states[4]} x={570} y={325} label="Airtable" tag="STORE" icon="db" />
                <N8nNode id={5} state={states[5]} x={290} y={325} label="Reply agent" tag="SEND" icon="send" hasOutput={false} />

                <circle ref={travelerRef} className="traveler" r="4" opacity="0">
                  <animateMotion ref={motionRef} dur="1.2s" fill="freeze" begin="indefinite" rotate="auto">
                    <mpath ref={mpathRef} href="#p1" />
                  </animateMotion>
                </circle>
              </svg>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted">
              <div>exec <span className="text-accent">#{runNum}</span> · {runTime} · {runCost}</div>
              <div>▶ auto-loop</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function N8nNode({
  id, state, x, y, label, tag, icon, hasInput = true, hasOutput = true,
}: {
  id: number; state: NodeState; x: number; y: number; label: string; tag: string;
  icon: 'mail' | 'star' | 'chat' | 'db' | 'send'; hasInput?: boolean; hasOutput?: boolean;
}) {
  const cls = `n8n-node${state === 'active' ? ' active' : state === 'done' ? ' done' : ''}`;
  const statusText = state === 'active' ? 'running' : state === 'done' ? 'done' : 'idle';
  return (
    <g className={cls} transform={`translate(${x}, ${y})`} data-id={id}>
      <rect className="n8n-node-bg" width="140" height="72" rx="10" />
      <rect className="n8n-icon-box" x="10" y="10" width="36" height="36" rx="8" />
      <g transform="translate(19, 19)">
        <IconPath name={icon} />
      </g>
      <text className="n8n-label" x="56" y="30">{label}</text>
      <text className="n8n-status" x="56" y="48">{statusText}</text>
      <text className="n8n-status" x="10" y="62" style={{ fill: 'var(--text-muted)', fontSize: '9px' }}>{tag}</text>
      {hasInput && <circle className="n8n-port" cx="0" cy="36" r="4" />}
      {hasOutput && <circle className="n8n-port" cx="140" cy="36" r="4" />}
    </g>
  );
}

function IconPath({ name }: { name: 'mail' | 'star' | 'chat' | 'db' | 'send' }) {
  switch (name) {
    case 'mail': return <path className="n8n-icon" d="M1 4 l0 10 l16 0 l0 -10 l-8 6 z M1 4 l8 6 l8 -6" />;
    case 'star': return <path className="n8n-icon" d="M9 1 l2 5 l5 1 l-4 4 l1 6 l-4 -3 l-4 3 l1 -6 l-4 -4 l5 -1 z" />;
    case 'chat': return <path className="n8n-icon" d="M17 10 a8 8 0 0 1 -12 7 l-4 1 l1 -4 a8 8 0 1 1 15 -4 z" />;
    case 'db': return (
      <>
        <ellipse className="n8n-icon" cx="9" cy="3" rx="8" ry="2.5" />
        <path className="n8n-icon" d="M1 3 l0 12 a8 2.5 0 0 0 16 0 l0 -12 M1 9 a8 2.5 0 0 0 16 0" />
      </>
    );
    case 'send': return <path className="n8n-icon" d="M17 1 l-8 16 l-3 -7 l-5 -2 z M17 1 l-11 9" />;
  }
}
