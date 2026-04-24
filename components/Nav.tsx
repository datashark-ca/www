export default function Nav() {
  return (
    <nav className="sticky top-0 z-[100] backdrop-blur-xl bg-bg-base/70 border-b border-border-subtle">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2.5 font-mono text-sm font-medium text-fg-primary no-underline">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 12 L9 6 L15 12 L21 6 M3 18 L9 12 L15 18 L21 12"
                stroke="#00E5FF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>datashark</span>
          </a>
          <ul className="hidden md:flex gap-8 list-none">
            <li><a href="#services" className="text-fg-secondary hover:text-fg-primary text-sm transition-colors no-underline">Services</a></li>
            <li><a href="#calculator" className="text-fg-secondary hover:text-fg-primary text-sm transition-colors no-underline">ROI</a></li>
            <li><a href="#demo" className="text-fg-secondary hover:text-fg-primary text-sm transition-colors no-underline">Live demo</a></li>
            <li><a href="#work" className="text-fg-secondary hover:text-fg-primary text-sm transition-colors no-underline">Case studies</a></li>
          </ul>
          <a href="#cta" className="bg-accent text-black px-4 py-2 rounded-md text-[13px] font-medium no-underline transition-all hover:shadow-[0_0_24px_rgba(0,229,255,0.35)]">
            Book audit →
          </a>
        </div>
      </div>
    </nav>
  );
}
