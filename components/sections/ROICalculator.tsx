'use client';

import { useState, useEffect, useRef } from 'react';
import Container from '../ui/Container';
import SectionLabel from '../ui/SectionLabel';

function useAnimatedNumber(target: number) {
  const [val, setVal] = useState(target);
  const raf = useRef<number | null>(null);
  const startVal = useRef(target);
  const startT = useRef<number | null>(null);
  useEffect(() => {
    startVal.current = val;
    startT.current = null;
    if (raf.current) cancelAnimationFrame(raf.current);
    function step(t: number) {
      if (!startT.current) startT.current = t;
      const p = Math.min((t - startT.current) / 400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(startVal.current + (target - startVal.current) * eased);
      if (p < 1) raf.current = requestAnimationFrame(step);
    }
    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return val;
}

export default function ROICalculator() {
  const [team, setTeam] = useState(8);
  const [hours, setHours] = useState(12);
  const [rate, setRate] = useState(75);
  const [pot, setPot] = useState(0.60);

  const hoursSaved = team * hours * 4.33 * pot;
  const dollarsSaved = hoursSaved * 12 * rate;
  const projectCost = 8000 + team * 400;
  const payback = projectCost / (dollarsSaved / 12);
  const roi = ((dollarsSaved * 3) - projectCost) / projectCost;

  const aHours = useAnimatedNumber(hoursSaved);
  const aDollars = useAnimatedNumber(dollarsSaved);
  const aPayback = useAnimatedNumber(payback);
  const aROI = useAnimatedNumber(roi);

  const fmtDollars = (v: number) => {
    if (v >= 1_000_000) return '$' + (v / 1_000_000).toFixed(1) + 'M';
    if (v >= 1_000) return '$' + Math.round(v / 1000) + 'k';
    return '$' + Math.round(v);
  };

  return (
    <section id="calculator" className="pt-32 pb-24 reveal relative z-10">
      <Container>
        <div className="flex flex-wrap justify-between items-end mb-12 gap-12">
          <div>
            <SectionLabel number="03">DOES THE MATH WORK</SectionLabel>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-tighter font-medium max-w-[22ch]">
              The calculator that will probably <span className="text-accent">end this page</span> for you.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[38ch]">
            Move the sliders. Watch the numbers. We'll wait.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-7 items-stretch">
          <div className="bg-bg-surface border border-border-default rounded-[14px] p-7 flex flex-col gap-6">
            <InputGroup label="Team size" display={`${team} ${team === 1 ? 'person' : 'people'}`}>
              <input type="range" min={1} max={50} value={team} onChange={(e) => setTeam(+e.target.value)} />
            </InputGroup>
            <InputGroup label="Hrs/week/person on repetitive tasks" display={`${hours} hrs`}>
              <input type="range" min={1} max={40} value={hours} onChange={(e) => setHours(+e.target.value)} />
            </InputGroup>
            <InputGroup label="Avg loaded hourly cost" display={`$${rate}`}>
              <input type="range" min={25} max={200} value={rate} onChange={(e) => setRate(+e.target.value)} />
            </InputGroup>
            <div>
              <div className="flex justify-between items-baseline font-mono text-[11px] text-fg-muted uppercase tracking-[0.08em] mb-3">
                <label>Industry</label>
              </div>
              <select
                value={pot}
                onChange={(e) => setPot(+e.target.value)}
                className="w-full bg-bg-raised text-fg-primary border border-border-default px-3.5 py-2.5 rounded-lg font-sans text-sm cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239BA3AF' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 14px center',
                }}
              >
                <option value={0.72}>Agency</option>
                <option value={0.68}>SaaS</option>
                <option value={0.65}>Ecommerce</option>
                <option value={0.58}>Professional services</option>
                <option value={0.55}>Real estate</option>
                <option value={0.60}>Other</option>
              </select>
            </div>
          </div>

          <div className="bg-bg-surface border border-border-default rounded-[14px] overflow-hidden flex flex-col">
            <div className="bg-bg-elevated px-[18px] py-3 border-b border-border-subtle flex items-center justify-between font-mono text-[11px] text-fg-muted">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
                <span className="w-2.5 h-2.5 rounded-full bg-bg-raised border border-border-default" />
              </div>
              <div>roi-calc.sh</div>
              <div>v2.1</div>
            </div>
            <div className="p-7 flex-1 flex flex-col gap-6">
              <div className="font-mono text-[11px] text-fg-muted">
                <span className="text-accent mr-2">›</span>
                ./calculate --team=<span className="text-accent">{team}</span> --hrs=<span className="text-accent">{hours}</span> --rate=<span className="text-accent">{rate}</span>
              </div>
              <div className="font-mono text-[11px] text-fg-secondary">running analysis…</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <MetricCard label="Hours recovered / mo" value={Math.round(aHours).toLocaleString()} arrow />
                <MetricCard label="Dollars saved / yr" value={fmtDollars(aDollars)} arrow />
                <MetricCard label="Payback period" value={aPayback.toFixed(1)} small="months" />
                <MetricCard label="3-year net ROI" value={aROI.toFixed(1) + '×'} arrow />
              </div>
            </div>
            <div className="px-[18px] py-3.5 border-t border-border-subtle bg-bg-elevated font-mono text-[11px] text-fg-muted flex justify-between">
              <div><span className="text-success">✓</span> calculation complete</div>
              <div>ready to deploy</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InputGroup({ label, display, children }: { label: string; display: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex justify-between items-baseline font-mono text-[11px] text-fg-muted uppercase tracking-[0.08em] mb-3">
        <label>{label}</label>
        <span className="text-sm text-accent normal-case tracking-normal">{display}</span>
      </div>
      {children}
    </div>
  );
}

function MetricCard({ label, value, arrow, small }: { label: string; value: string; arrow?: boolean; small?: string }) {
  return (
    <div className="bg-bg-elevated border border-border-subtle rounded-[10px] p-5 flex flex-col gap-2">
      <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.1em] flex items-center gap-1.5 before:content-['›'] before:text-accent">
        {label}
      </div>
      <div className="font-mono text-[28px] font-medium text-fg-primary -tracking-wider leading-none flex items-baseline gap-2">
        <span>{value}</span>
        {arrow && <span className="text-sm text-success">▲</span>}
        {small && <span className="text-sm text-fg-muted">{small}</span>}
      </div>
    </div>
  );
}
