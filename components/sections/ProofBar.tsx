export default function ProofBar() {
  const stats = [
    { value: '12,400', unit: '+', label: 'hours automated' },
    { value: '38', unit: '', label: 'workflows deployed' },
    { value: '4.2', unit: '×', label: 'avg. ROI' },
    { value: '14', unit: 'd', label: 'median deploy' },
  ];
  return (
    <section className="py-12 border-t border-b border-border-subtle relative z-10">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1.5 px-6 ${i === 0 ? 'md:pl-0' : ''} ${i < stats.length - 1 ? 'md:border-r border-border-subtle' : ''} ${i < 2 ? 'pb-4 md:pb-0 border-b md:border-b-0 border-border-subtle' : 'pt-4 md:pt-0'}`}
            >
              <div className="font-mono text-[32px] font-medium text-fg-primary -tracking-wider leading-none">
                {s.value}
                {s.unit && <span className="text-base text-accent ml-0.5">{s.unit}</span>}
              </div>
              <div className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.12em]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
