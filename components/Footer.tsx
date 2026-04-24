export default function Footer() {
  return (
    <footer className="pt-16 pb-8 border-t border-border-subtle relative z-10">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-sm font-medium">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 12 L9 6 L15 12 L21 6 M3 18 L9 12 L15 18 L21 12" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>datashark</span>
            </div>
            <p className="text-[13px] text-fg-secondary max-w-[32ch] mt-3 leading-relaxed">
              Streamlining workflows with smart automation, real-time data, and scalable systems built to save time, reduce errors, and unlock productivity.
            </p>
            <div className="font-mono text-[11px] text-fg-muted mt-4 tracking-wider">TORONTO · CANADA</div>
          </div>

          <FooterCol title="Services" items={[
            { label: 'Workflow automation', href: '#services' },
            { label: 'Email & lead engines', href: '#services' },
            { label: 'Data & dashboards', href: '#services' },
            { label: 'Onboarding automation', href: '#services' },
          ]}/>
          <FooterCol title="Company" items={[
            { label: 'About', href: '#' },
            { label: 'Case studies', href: '#work' },
            { label: 'Contact', href: '#cta' },
            { label: 'Blog', href: '#' },
          ]}/>
          <FooterCol title="Legal" items={[
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ]}/>
        </div>
        <div className="pt-6 border-t border-border-subtle flex flex-wrap justify-between items-center gap-4 font-mono text-[11px] text-fg-muted">
          <div>© 2026 Datashark · All rights reserved</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-sm" />
            <span>// SYSTEM STATUS: OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h5 className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.12em] mb-4 font-medium">{title}</h5>
      <ul className="list-none space-y-2.5">
        {items.map((it) => (
          <li key={it.label}>
            <a href={it.href} className="text-fg-secondary hover:text-fg-primary text-sm no-underline transition-colors">{it.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
