'use client';

import { useEffect, useRef, useState } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

const TOOLS = [
  { name: 'Zapier', x: 180, y: 80, desc: 'Glue for simple routes · we use it when speed beats depth' },
  { name: 'Make', x: 320, y: 50, desc: 'Visual workflows · our go-to for complex branching logic' },
  { name: 'n8n', x: 120, y: 200, desc: 'Self-hosted automation · when data privacy matters' },
  { name: 'Airtable', x: 280, y: 340, desc: 'Spreadsheet-database hybrid that replaces 5 tools' },
  { name: 'Notion', x: 180, y: 370, desc: 'Source of truth + AI-generated client docs' },
  { name: 'Slack', x: 50, y: 320, desc: 'Where alerts, approvals, and AI handoffs live' },
  { name: 'Gmail', x: 820, y: 80, desc: 'Classification, triage, and draft reply generation' },
  { name: 'Drive', x: 920, y: 180, desc: "Auto-filed docs, org'd by client and project phase" },
  { name: 'Stripe', x: 880, y: 320, desc: 'Payment triggers that kick off everything else' },
  { name: 'HubSpot', x: 750, y: 380, desc: 'CRM hygiene · dedup · enrichment · lifecycle routing' },
  { name: 'OpenAI', x: 680, y: 50, desc: 'When GPT-class reasoning is the right tool' },
  { name: 'Claude', x: 500, y: 30, desc: 'Default for classification, drafting, structured outputs' },
  { name: 'Clay', x: 620, y: 380, desc: 'Lead enrichment pipelines at scale' },
  { name: 'Apollo', x: 420, y: 370, desc: 'Outbound targeting + sequencing integrations' },
  { name: 'Attio', x: 850, y: 250, desc: 'Next-gen CRM · for teams outgrowing HubSpot' },
  { name: 'Webflow', x: 60, y: 150, desc: 'Site forms → CRM → triage · closing the loop' },
];

export default function Integrations() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [drifts, setDrifts] = useState<number[]>(() => TOOLS.map(() => 0));
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Drift animation
  useEffect(() => {
    const phases = TOOLS.map(() => Math.random() * Math.PI * 2);
    const amps = TOOLS.map(() => 2 + Math.random() * 2);
    const speeds = TOOLS.map(() => 0.0004 + Math.random() * 0.0004);
    let raf = 0;
    function frame(t: number) {
      setDrifts(TOOLS.map((_, i) => Math.sin(t * speeds[i] + phases[i]) * amps[i]));
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  function handleEnter(idx: number, el: SVGGElement) {
    setHovered(idx);
    const wrap = wrapRef.current;
    if (!wrap) return;
    const wrapRect = wrap.getBoundingClientRect();
    const nodeRect = el.getBoundingClientRect();
    setTooltipPos({
      x: nodeRect.left - wrapRect.left + nodeRect.width / 2,
      y: nodeRect.top - wrapRect.top - 10,
    });
  }

  return (
    <section className="py-24 reveal relative z-10">
      <Container>
        <div className="mb-12">
          <SectionLabel number="07">WORKS WITH YOUR STACK</SectionLabel>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[22ch]">
            If your team already uses it, <span className="text-accent">we already automate it.</span>
          </h2>
        </div>

        <div className="bg-bg-surface border border-border-default rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted flex justify-between">
            <span>integration_map.svg</span>
            <span className="text-accent">16 connected · 40+ available</span>
          </div>

          <div
            ref={wrapRef}
            className="relative h-[440px]"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.05), transparent 50%)' }}
          >
            {tooltipPos && hovered !== null && (
              <div
                className="absolute bg-bg-elevated border border-accent rounded-lg px-3.5 py-2.5 text-xs text-fg-primary pointer-events-none whitespace-nowrap z-10 shadow-[0_4px_24px_rgba(0,229,255,0.15)]"
                style={{ left: tooltipPos.x, top: tooltipPos.y, transform: 'translate(-50%, -100%)' }}
              >
                <strong className="text-accent font-mono text-[11px] block mb-1">{TOOLS[hovered].name}</strong>
                <span className="text-fg-secondary text-[11px]">{TOOLS[hovered].desc}</span>
              </div>
            )}

            <svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
              {/* Lines */}
              {TOOLS.map((tool, i) => (
                <line
                  key={`line-${i}`}
                  x1={500}
                  y1={220}
                  x2={tool.x}
                  y2={tool.y + drifts[i]}
                  className={`const-line ${hovered === i ? 'highlight' : ''}`}
                />
              ))}

              {/* Core */}
              <g transform="translate(500, 220)">
                <circle r="40" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 16px rgba(0,229,255,0.35))' }} />
                <circle r="52" fill="none" stroke="var(--accent)" strokeWidth="0.5" opacity="0.4">
                  <animate attributeName="r" from="42" to="70" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x="0" y="4" textAnchor="middle" fill="var(--accent)" fontFamily="JetBrains Mono" fontSize="13" fontWeight="500">
                  Datashark
                </text>
              </g>

              {/* Nodes */}
              {TOOLS.map((tool, i) => (
                <g
                  key={tool.name}
                  className="const-node"
                  transform={`translate(${tool.x}, ${tool.y + drifts[i]})`}
                  onMouseEnter={(e) => handleEnter(i, e.currentTarget as unknown as SVGGElement)}
                  onMouseLeave={() => { setHovered(null); setTooltipPos(null); }}
                >
                  <circle r="22" />
                  <text x="0" y="3">{tool.name}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="px-5 py-3.5 border-t border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted text-center">
            // HOVER ANY TOOL TO SEE WHAT WE TYPICALLY DO WITH IT
          </div>
        </div>
      </Container>
    </section>
  );
}
