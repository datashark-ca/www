import Container from '../ui/Container';
import { PrimaryButton, GhostButton, ArrowIcon } from '../ui/Buttons';

export default function CTA() {
  return (
    <section id="cta" className="py-24 reveal relative z-10">
      <Container>
        <div
          className="relative overflow-hidden border border-border-default rounded-[20px] py-20 px-10 text-center"
          style={{
            background:
              'radial-gradient(circle at 20% 30%, rgba(0, 229, 255, 0.08), transparent 50%), radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.06), transparent 50%), var(--bg-surface)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
            }}
          />
          <div className="relative">
            <div className="font-mono text-[11px] font-medium text-fg-muted tracking-[0.12em] uppercase mb-5 flex justify-center">
              <span className="text-accent mr-2">//</span> FREE 30-MIN AUDIT
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] max-w-[18ch] mx-auto mb-4 font-medium leading-[1.15] tracking-tighter">
              Let's find the 15 hours.
            </h2>
            <p className="text-[17px] leading-[1.55] text-fg-secondary max-w-[44ch] mx-auto mb-8">
              You leave with a short list of the highest-ROI automations in your business — whether or not you hire us. No pitch deck. No pressure.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <PrimaryButton href="#">
                Book your audit
                <ArrowIcon />
              </PrimaryButton>
              <GhostButton href="mailto:hello@datashark.ca">Send an email</GhostButton>
            </div>
            <div className="mt-6 font-mono text-[11px] text-fg-muted flex items-center justify-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-sm" />
              <span>typically responds within 2 business hours</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
